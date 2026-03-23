This project is creates a web application allowing users to browse and view online courses. 
Users can explore course catalogues, view detailed course information including modules and instructors and see updates when courses are added to the database.  

You should be able to click on both links 

1. Video link (1) Full demonstartion (Before I moved files into respective components): https://drive.google.com/file/d/1ia4eOAIT4wXNfhYlG_rp28Nq9Z4En4bw/view?usp=sharing 

2. Video Link (2) Short video running application on VS code after putting files in components: https://drive.google.com/file/d/1LfxdBEyjfXA-W48WxspBqEHemUe3UwBD/view?usp=sharing 

Components 

Component 1: 
Files for user interface with responsive design, course listing page, and detailed course view. Built with Vite React Router, and CSS Grid/Flexbox for mobile first layout. 
Main files included: App.jsx, HomePage.jsx, CourseDetailPage.jsx, Navbar.jsx, CourseCard.jsx and associated CSS files. 

Component 2:  
Files for node.js and express rest API with mongodb atlas integration. Includes course data model, three API endpoints (GET all courses, GET by ID and POST new course) and database connection handling. 
Main files included: server.js, models/Course.js, routes/courses.js, .env configuration and package.json. 

Component 3:  
Files for integration between frontend and backend through API calls. It includes the two main pages that retrieve course data from the backend and displays it actively. 
Main files included: HomePage.jsx and CourseDetailPage.jsx 

Component:4 
Files for reports covering caching implementation strategies, load balancing with Nginx and high availability conceptual resolutions for both the backend application and mongodb database. 
Main files included: Advanced Functionality Report.pdf and Code Overview.pdf.


Setup Instructions

Prerequisites Make sure to have the following: Node.js (version 14 or higher) MongoDB Atlas account with connection string npm package manager

Backend Setup Navigate to backend folder: Run: cd microcourses-backend

Install dependencies: Run: npm install

Then configure the environment variables.

Create a .env file in the backend root directory.

Add your MongoDB Atlas connection string: Which should look like this: MONGODB_URI=mongodb-atlas-connection-string-and-password PORT=5001

Start the backend server: Run npm start

Then you should see: Server is running on port 5001 MongoDB connected successfully.  

!!!!!!Running the Application (! I used VS Code so these are the steps that i used)

Important: Both servers must be running simultaneously.

1. Backend (Terminal 1):
    Open Compnent 2 Integrated Terminal 
    In Terminal: 
    Run: cd microcourses-backend
    Then Run: npm start

2. Frontend (Terminal 2):
    Open Compnent 1 Integrated Terminal 
    In Terminal:
    Run: cd microcourses-frontend
    Then Run: npm run dev

3. Access the application:
   Open browser to http://localhost:5173


(Note: Make sure both servers must be running simultaneously for the application to work)

API Endpoint http://localhost:5001

Sample POST Request to Add New Course

Json file:
{
  "title": "Python for Beginners",
  "description": "Learn Python programming from scratch with this course. You'll start with the basics like variables and data types and then move on to functions, loops and object oriented programming. The course includes plenty of practical exercises and small projects to help you build confidence as you learn. Perfect for complete beginners who want to start their programming journey with one of the most popular languages.",
  "instructor": "Alex Smith",
  "duration": 8,
  "category": "Programming",
  "image": "https://placehold.co/300x200/FFD700/000000?text=Python",
  "modules": [
    "Variables and Data Types",
    "Functions and Parameters",
    "Loops and Conditionals",
    "Lists and Dictionaries",
    "Object Oriented Programming",
    "Building Your First Project"
  ]
}


