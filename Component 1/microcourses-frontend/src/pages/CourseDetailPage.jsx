import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './CourseDetailPage.css';

function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      const response = await fetch(`http://localhost:5001/courses/${id}`);
      const data = await response.json();
      setCourse(data);
    };

    fetchCourse();
  }, [id]);

  if (!course) {
    return null;
  }

  return (
    <div className="course-detail-page">
      <Link to="/" className="back-link">← Back to courses</Link>
      
      <div className="course-header">
        <img 
          src={course.image || 'https://placehold.co/800x400'} 
          alt={course.title}
          className="course-detail-image"
        />
        <div className="course-header-content">
          <h1 className="course-detail-title">{course.title}</h1>
          <div className="course-meta">
            <span className="meta-item"> {course.instructor}</span>
            <span className="meta-item"> {course.category}</span>
            <span className="meta-item"> {course.duration} hours</span>
          </div>
        </div>
      </div>

      <div className="course-body">
        <div className="course-main">
          <section className="course-section">
            <h2>About This Course</h2>
            <p className="course-detail-description">{course.description}</p>
          </section>

          {course.modules && course.modules.length > 0 && (
            <section className="course-section">
              <h2>Course outlines</h2>
              <ul className="modules-list">
                {course.modules.map((module, index) => (
                  <li key={index} className="module-item">
                    <span className="module-number">{index + 1}</span>
                    <span className="module-name">{module}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="course-sidebar">
          <div className="enrollment-card">
            <h3>Want to start learning?</h3>
            <p className="enrollment-text">
              Join students already enrolled in this course.
            </p>
            <button className="enroll-btn">Enroll Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailPage;