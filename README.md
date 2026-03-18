This project is creates a web application allowing users to browse and view online courses. 
Users can explore course catalogues, view detailed course information including modules and instructors and see updates when courses are added to the database.

Video link: https://drive.google.com/file/d/1ia4eOAIT4wXNfhYlG_rp28Nq9Z4En4bw/view?usp=sharing

Setup Instructions

Prerequisites Make sure to have the following: Node.js (version 14 or higher) MongoDB Atlas account with connection string npm package manager

Backend Setup Navigate to backend folder: Run: cd microcourses-backend

Install dependencies: Run: npm install

Then configure the environment variables.

Create a .env file in the backend root directory.

Add your MongoDB Atlas connection string: Which should look like this: MONGODB_URI=mongodb-atlas-connection-string-and-password PORT=5001

Start the backend server: Run npm start

Then you should see: Server is running on port 5001 MongoDB connected successfully.

Frontend Setup Navigate to frontend folder: Run: cd microcourses-frontend

Install dependencies: Run: npm install

Start the development server: Run: npm run dev

Frontend should run on http://localhost:5173

Running the Application

Start backend server (Terminal 1): Run: cd microcourses-backend npm start

Start frontend server (Terminal 2): Run: cd microcourses-frontend npm run dev

Open browser: Go to http://localhost:5173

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

