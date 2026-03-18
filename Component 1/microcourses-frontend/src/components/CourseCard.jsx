import React from 'react';
import { Link } from 'react-router-dom';
import './CourseCard.css';

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img
        src={course.image}
        alt={course.title}
        className="course-image"
      />
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">{course.description}</p>
        <div className="course-info">
          <span className="course-duration"> {course.duration} hours</span>
        </div>
        <Link to={`/course/${course._id}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CourseCard; 
