import React from "react"
import { useDispatch } from "react-redux"
import {
  approveLeave,
  fetchLeaveById,
  rejectLeave,
} from "../redux/reducer/leaveSlice"
import StageNode from "./StageNode"
import toast from "react-hot-toast"

import curve1 from "../assets/image/Vector 3.svg"
import curve2 from "../assets/image/Vector 4.svg"
import curve3 from "../assets/image/Vector 5.svg"
import curve4 from "../assets/image/Vector 6.svg"
import { useNavigate } from "react-router-dom"

// positions for each role along the path
const rolePositions = {
  employee: {
    left: "88px",
    top: "145px",
    labelPosition: "top",
    name: "Employee",
  },
  teamLead: {
    left: "271px",
    top: "243px",
    labelPosition: "bottom",
    name: "Team Lead",
  },
  projectLead: {
    left: "483px",
    top: "85px",
    labelPosition: "top",
    name: "Project Lead",
  },
  HR: {
    left: "666px",
    top: "288px",
    labelPosition: "bottom",
    name: "HR",
  },
  CEO: { left: "852px", top: "139px", labelPosition: "top", name: "CEO" },
}

export default function LeavePanel({ leaveData, currentUser }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const leave = leaveData
  const flow = ["employee", "teamLead", "projectLead", "HR", "CEO"]

  const getStageStatus = (role) => {
    const approval = leave.approvals?.find((a) => a.role === role)

    if (approval) {
      if (approval.action === "approved") return "completed"
      if (approval.action === "rejected") return "rejected"
    }

    if (role === "CEO" && approval?.action === "approved") {
      leave.status = "approved"
      return "completed"
    }

    if (leave.status?.toLowerCase() === "approved") return "completed"
    if (leave.status?.toLowerCase() === "rejected") return "upcoming"
    if (role === leave.currentApprover) return "current"

    const flowIdx = flow.indexOf(role)
    const currentIdx = flow.indexOf(leave.currentApprover)
    if (flowIdx < currentIdx) return "completed"

    return "upcoming"
  }

  const isCurrentApprover =
    currentUser && currentUser.role === leave?.currentApprover

  const handleApprove = async () => {
    try {
      await dispatch(approveLeave({ id: leave._id })).unwrap()
      dispatch(fetchLeaveById(leave._id))
      toast.success("Leave approved successfully ")
    } catch (e) {
      toast.error(e?.message || "Approve failed ")
    }
  }

  const handleReject = async () => {
    if (!confirm("Are you sure you want to reject this leave?")) return
    try {
      await dispatch(
        rejectLeave({ id: leave._id, approverId: currentUser._id })
      ).unwrap()
      dispatch(fetchLeaveById(leave._id))
      toast.success("Leave rejected successfully ")
    } catch (e) {
      toast.error(e?.message || "Reject failed ")
    }
  }

  return (
    <div className="bg-white rounded-lg shadow py-4 w-full max-w-[943px] min-h-[650px] flex flex-col justify-between">
      {/* Header */}
      <div className="ml-8">
        <h2
          className="font-medium text-[24px] leading-[32px] tracking-[0.08em] text-[#4D4D4D] mb-4 hover:text-blue-500 hover:underline cursor-pointer"
          onClick={() => navigate("/")}
        >
          Leave Status
        </h2>
        <div className="border-b mb-4 w-[863px] border-[#43C8FF]" />
      </div>

      <div className="relative mb-8 flex-1">
        <img
          src={curve1}
          alt=""
          className="absolute left-[98.58px] top-[161px] w-[195.42px] h-[110.5px]"
        />
        <img
          src={curve2}
          alt=""
          className="absolute left-[299px] top-[100.18px] w-[197px] h-[169.32px]"
        />
        <img
          src={curve3}
          alt=""
          className="absolute left-[499.5px] top-[104.5px] w-[182.5px] h-[206px]"
        />
        <img
          src={curve4}
          alt=""
          className="absolute left-[689.5px] top-[162.5px] w-[182.5px] h-[164.28px]"
        />

        {/* Absolute positioned nodes */}
        {flow.map((role) => {
          const pos = rolePositions[role]
          let user = null

          if (role === "employee") {
            user = leave.employeeId
          } else {
            const approval = leave.approvals?.find((a) => a.role === role)
            user = approval ? approval.approverId : null
          }

          return (
            <div
              key={role}
              className="absolute"
              style={{ left: pos.left, top: pos.top }}
            >
              <StageNode
                role={role}
                name={pos.name}
                labelPosition={pos.labelPosition}
                status={getStageStatus(role)}
                user={user}
              />
            </div>
          )
        })}
      </div>

      {/* Approve / Reject actions */}
      <div className="flex justify-end items-center space-x-4">
        {leave?.status?.toLowerCase() === "approved" ? (
          <div className="text-green-600 font-semibold text-sm">
            This leave is fully approved
          </div>
        ) : leave?.status?.toLowerCase() === "rejected" ? (
          <div className="text-red-600 font-semibold text-sm">
            🚫 This leave request was rejected
          </div>
        ) : isCurrentApprover ? (
          <div className="flex flex-col space-y-4">
            <div className="text-sm font-[450]">
              Check details, then Approve or Reject
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleReject}
                className="bg-[#F34040] text-white px-[30px] py-[10px] rounded-md shadow w-[173px] h-[43px]"
              >
                Reject Leave
              </button>
              <button
                onClick={handleApprove}
                className="bg-[#31ED31] text-white px-[30px] py-[10px] rounded-md shadow w-[173px] h-[43px]"
              >
                Approve Leave
              </button>
            </div>
          </div>
        ) : (
          <div className="text-sm text-gray-500">
            {currentUser.role?.toLowerCase() === "employee"
              ? "You can only view the status of leave"
              : `Now the current approver is ${leave?.currentApprover}`}
          </div>
        )}
      </div>
    </div>
  )
}
