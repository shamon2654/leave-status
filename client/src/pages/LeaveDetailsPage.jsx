import React, { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"

import LeavePanel from "../components/LeavePanel"
import { fetchLeaveById } from "../redux/reducer/leaveSlice"
import Header from "../components/Header"

const mockCurrentUser = {
  _id: "64a0b2c3d4e5f67890123456",
  name: "Team Lead User",
  role: "teamLead",
}

export default function LeaveDetailsPage() {
  const { user } = useSelector((s) => s.auth)
  const { leaveId } = useParams()
  const dispatch = useDispatch()
  console.log(leaveId)
  const {
    selectedLeave: leaveData,
    loading,
    error,
  } = useSelector((s) => s.leaves)

  useEffect(() => {
    dispatch(fetchLeaveById(leaveId))
  }, [leaveId, dispatch])

  if (loading) return <div>Loading...</div>
  if (error) return <div className="text-red-500">Error: {error}</div>
  if (!leaveData) return <div>No data</div>

  return (
    <>
      <Header />
      <div className="container mx-auto p-8">
        <LeavePanel
          leaveId={leaveId}
          leaveData={leaveData}
          currentUser={user}
          onUpdate={(updatedLeave) => {
            // Dispatch an action to update Redux state here if needed
            // e.g., dispatch(updateLeaveInStore(updatedLeave))
            console.log("Leave updated:", updatedLeave)
          }}
        />
      </div>
    </>
  )
}
