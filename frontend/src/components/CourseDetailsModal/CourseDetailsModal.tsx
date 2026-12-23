import { getCourseDetails } from "#services/courses";
import { useRequest } from "#services/hooks/useRequest";
import { useEffect} from "react";
import styles from "./CourseDetailModal.module.css";

interface CourseDetailsModalProps{
    courseCode: string;
    onClose: () => void;
}

export function CourseDetailsModal({
    courseCode,
    onClose,
}: CourseDetailsModalProps){
    const{data, error, isLoading, retry} = useRequest(
        courseCode,
        (signal) => getCourseDetails(courseCode, signal),
    );
    useEffect(() => {
        const handleKeyDown = (event: globalThis.KeyboardEvent) => {
            if (event.key === "Escape"){
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]
    )
    return(
        <div className = {styles.overlay} onClick = {onClose}>
            <div
            className = {styles.modal}
            role = "dialog"
            aria-modal = "true"
            aria-labelledby = "course-modal-title"
            onClick = {(event) => event.stopPropagation()}
            >
                {isLoading || (!data && !error) ? (
                    <p> Loading course details...</p>
                ) : error ? (
                    <>
                    <h2>Unable to load course details</h2>
                    <p>error</p>
                    <button onClick = {retry}>Try again</button>
                    </>
                ) : (
                    <>
                    <h2 id = "course-modal-title">{data?.courseCode}</h2>
                    <h3>{data?.title}</h3>
                    <p>Credits: {data?.credits}</p>
                    
                    <section className={styles.section}>
                        <h3>Description</h3>
                        <p>{data?.description || "No description available."}</p>
                    </section>

                    <section>
                        <h3>Prerequisites</h3>
                        <p>{data?.prerequisitesText || "No prerequisites listed."}</p>
                    </section>

                    <section>
                        <h3>Corerequisites</h3>
                        <p>{data?.corequisitesText || "No corerequisites listed."}</p>
                    </section>

                    {data?.outlineUrl && (
                        <a
                        href = {data.outlineUrl}
                        target = "_blank"
                        rel = "noreferrer"
                        >
                            View course outline
                        </a>
                    )}
                    </>
                )}
                <button 
                type = "button"
                className = {styles.closeButton}
                onClick = {onClose}
                aria-label = "Close course details"
                >
                    Close
                </button>
            </div>
        </div>
    );
}