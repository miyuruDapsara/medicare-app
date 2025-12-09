const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  admissionDate: {
    type: Date,
    default: Date.now,
  },
 
  ward: {
    type: String,
    required: true,
  },
  bedNumber: {
    type: String,
    required: true,
  },
  dischargeDate: {
    type: Date,
  },
  progressNote: [{
    note: String,
    date:{
      type:Date,
      default:Date.now
    }
  }],
},
{ timestamps: true }
);

const Admission = mongoose.model("Admission", AdmissionSchema);

module.exports = Admission;
