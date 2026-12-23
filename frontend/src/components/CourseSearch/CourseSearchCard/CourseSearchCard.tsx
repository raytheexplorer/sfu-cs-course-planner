import type { Course } from "#types/Course";
import styles from "./CourseSearchCard.module.css";
interface CourseSearchCardProps {
  course: Course;
  onSelect: (course: Course) => void;
  onViewDetails: (course: Course) => void;
}

export const CourseSearchCard = ({
  course,
  onSelect,
  onViewDetails
}: CourseSearchCardProps) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.code}>{course.courseCode}</h3>
      <p className={styles.title}>{course.title}</p>
      <p className={styles.credits}>({course.credits})</p>
      <button
        type="button"
        className={styles.button}
        onClick={() => {
          onSelect(course);
        }}
      >
        Add course
      </button>
      <button
        type = "button"
        className={styles.button}
        onClick={() => {
        onViewDetails(course);
        }}
        >
          View details
        </button>
    </div>
  );
};
