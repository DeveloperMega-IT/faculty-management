const mongoose = require('mongoose');

const FacultySchema = new mongoose.Schema({
  facultyId: { type: String, unique: true, required: true },
  name: String,
  email: { type: String, unique: true, required: true },
  phone: String,
  department: String,
  designation: String,
  joiningDate: Date,
});

module.exports = mongoose.model('Faculty', FacultySchema);
