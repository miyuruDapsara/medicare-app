 const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: [ "doctor", "admin","nurse","lab","pharmacist","receptionist","technition"],
  },
  password: {
    type: String,
    required: true,
  },
  profileImage: {
    type: String,
  },

  resetToken: {
    type: String,
  },
  
  resetTokenExpiration: {
    type: Date,
  },
  specialization:{
    type:String,
  },
  Qualifications:{
    type:String,
  },
  experience:{
    type:String,
  },

  availability:[
    {day:String,startTime:String,endTime:String}
  ]

},
  { timestamps: true }
);


module.exports = mongoose.model('User', UserSchema);