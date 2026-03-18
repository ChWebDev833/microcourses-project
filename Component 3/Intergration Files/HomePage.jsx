import React, { useState, useEffect } from 'react';
import CourseCard from '../components/CourseCard.jsx';
import './HomePage.css';

function HomePage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const response = await fetch('http://localhost:5001/courses');
      const data = await response.json();
      setCourses(data);
    };

    fetchCourses();
  }, []);

  return (
    <div className="home-page">
      <div className="banner">
        <h1>Welcome to MicroCourses</h1>
        <p>Discover your next skill with our online courses</p>
      </div>

      <div className="courses-container">
        <h2 className="section-title">Available Courses</h2>
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;