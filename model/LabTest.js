const mongoose = require("mongoose");

const LabTestSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    testName: {
      type: String,
      required: true,
      trim: true,
    },
    status:{
      type: String,
      enum: ["Pending", "Completed","sample_collected","processed"],
      default: "Pending",
      trim: true,
    },
    assignedTechnician: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    reportFile: {
      type: String,
    },
    updatedDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LabTest", LabTestSchema);
