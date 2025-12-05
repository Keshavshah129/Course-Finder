import CourseCard from "./CourseCard";

function CourseList({ courses }) {
  if (!courses.length) {
    return <p className="empty-state">No courses found.</p>;
  }

  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
  
}

export default CourseList;

