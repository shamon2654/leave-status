import mongoose from "mongoose"

const approvalLogSchema = new mongoose.Schema({
  approverId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  role: String,
  action: { type: String, enum: ["approved", "rejected"] },
  timestamp: { type: Date, default: Date.now },
  note: String,
})

const leaveRequestSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    reason: { type: String },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "Pending",
    },
    currentApprover: {
      type: String,
      enum: ["teamLead", "projectLead", "HR", "CEO", null],
      default: "teamLead",
    },
    approvals: [approvalLogSchema],
  },
  { timestamps: true }
)

export default mongoose.model("LeaveRequest", leaveRequestSchema)
