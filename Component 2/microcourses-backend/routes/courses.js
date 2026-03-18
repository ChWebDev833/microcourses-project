const express = require('express');
const router = express.Router();
const Course = require('../models/Course');


router.get('/', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});


router.get('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course);
});

router.post('/', async (req, res) => {
  const newCourse = new Course({
    title: req.body.title,
    description: req.body.description,
    instructor: req.body.instructor,
    duration: req.body.duration,
    category: req.body.category,
    image: req.body.image,
    modules: req.body.modules
  });

  const savedCourse = await newCourse.save();
  res.json(savedCourse);
});

module.exports = router;