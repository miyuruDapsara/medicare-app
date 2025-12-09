const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    patientId: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    contact: {
      type: String,
      required: true,
    },
    address: {
      type: string,
      required: true,
    },
    medicalHistory: [
      {
        type: string,
        required: true,
      },
    ],
    documents: [
      {
        fileName:String,
        fileUrl:String,
        uplordedDate:String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);
