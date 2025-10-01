const express = require('express');
const bodyParser = require('body-parser');

const app = express(); // Must initialize app BEFORE using it

const adminRoutes = require('./routes/adminRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const studentRoutes = require('./routes/studentRoutes');
const reportRoutes = require('./routes/reportRoutes');
const userRoutes = require('./routes/userRoutes'); // userRoutes last added

app.use(bodyParser.json());

// Use routes AFTER app is created
app.use(adminRoutes);
app.use(teacherRoutes);
app.use(studentRoutes);
app.use(reportRoutes);
app.use(userRoutes); // <-- now app exists

module.exports = app;
