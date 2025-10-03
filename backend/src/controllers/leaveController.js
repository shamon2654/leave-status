import LeaveRequest from "../models/LeaveRequest.model.js"
import User from "../models/user.model.js"

const APPROVAL_FLOW = ["teamLead", "projectLead", "HR", "CEO"]

export const createLeave = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({ msg: "User not found" })
    }

    if (user.role !== "employee") {
      return res.status(401).json({ msg: "Only employees can request leave" })
    }

    const { startDate, endDate, reason } = req.body

    const leave = await LeaveRequest.create({
      employeeId: user._id,
      startDate,
      endDate,
      reason,
      status: "pending",
      currentApprover: APPROVAL_FLOW[0],
    })

    res.status(201).json(leave)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

export const getLeave = async (req, res) => {
  try {
    const leave = await LeaveRequest.findById(req.params.id)
      .populate("employeeId", "name role profileImage")
      .populate("approvals.approverId", "name role profileImage")
    if (!leave) return res.status(404).json({ message: "Leave not found" })

    res.json({
      leave,
      approvalFlow: APPROVAL_FLOW,
    })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

export const getAllLeave = async (req, res) => {
  try {
    let filter = {}

    if (req.user?.role === "Employee") {
      filter = { employeeId: req.user._id }
    }

    const leaves = await LeaveRequest.find(filter)
      .populate("employeeId", "name role profileImage")
      .populate("approvals.approverId", "name role profileImage")
      .sort({ createdAt: -1 })

    return res.status(200).json({
      leaves,
      approvalFlow: APPROVAL_FLOW,
      count: leaves.length,
    })
  } catch (err) {
    console.error("Error in getAllLeave:", err.message)
    return res.status(500).json({ message: "Server error", error: err.message })
  }
}

export const approveLeave = async (req, res) => {
  try {
    const { id } = req.params
    const approverId = req.user.id
    const note = req.body.note || ""

    let leave = await LeaveRequest.findById(id)
    if (!leave) return res.status(404).json({ message: "Leave not found" })

    if (leave.status !== "pending") {
      return res.status(400).json({ message: "Leave already finalized" })
    }

    const approver = await User.findById(approverId)
    if (!approver) {
      return res.status(404).json({ message: "Approver not found" })
    }

    if (approver.role !== leave.currentApprover) {
      return res
        .status(403)
        .json({ message: "Not authorized to approve at this stage" })
    }

    const alreadyApproved = leave.approvals.some(
      (apvr) => apvr.approverId.toString() === approverId
    )
    if (alreadyApproved) {
      return res
        .status(400)
        .json({ message: "This user already finalized their action" })
    }

    leave.approvals.push({
      approverId,
      role: approver.role,
      action: "approved",
      note,
    })

    const approvalFlow = ["Team Lead", "Project Lead", "HR", "CEO"]
    const currentIndex = approvalFlow.indexOf(approver.role)

    if (currentIndex < approvalFlow.length - 1) {
      leave.currentApprover = approvalFlow[currentIndex + 1]
    } else {
      leave.currentApprover = null
      leave.status = "approved"
    }

    await leave.save()

    leave = await LeaveRequest.findById(id)
      .populate("employeeId", "name role profileImage")
      .populate("approvals.approverId", "name role profileImage")

    res.json({ message: "Leave approved successfully", leave })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

export const rejectLeave = async (req, res) => {
  try {
    const { id } = req.params
    const approverId = req.body.approverId
    const note = req.body.note || ""

    let leave = await LeaveRequest.findById(id)
    if (!leave) return res.status(404).json({ message: "Leave not found" })
    if (leave.status !== "pending")
      return res.status(400).json({ message: "Already finalized" })

    const approver = await User.findById(approverId)
    if (!approver)
      return res.status(404).json({ message: "Approver not found" })

    if (approver.role !== leave.currentApprover) {
      return res
        .status(403)
        .json({ message: "Not authorized to reject this stage" })
    }

    leave.approvals.push({
      approverId,
      role: approver.role,
      action: "rejected",
      note,
    })

    leave.status = "rejected"
    leave.currentApprover = null

  
    await leave.save()


    leave = await LeaveRequest.findById(id)
      .populate("employeeId", "name role profileImage")
      .populate("approvals.approverId", "name role profileImage")

    res.json(leave)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}
