import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createLeave, fetchLeaves } from "../redux/reducer/leaveSlice"
import { Link } from "react-router-dom"
import { CircleUser } from "lucide-react"
import { useState } from "react"
import LeaveRequestModal from "../components/LeaveRequestModal"
import Header from "../components/Header"

const APPROVAL_FLOW = ["Team Lead", "Project Lead", "HR", "CEO"]

const LeavelistPage = () => {
  const { leaves } = useSelector((s) => s.leaves)
  const { user } = useSelector((s) => s.auth)
  const dispatch = useDispatch()
  console.log(leaves)
  const [isModalOpen, setIsModalOpen] = useState(false)
  useEffect(() => {
    dispatch(fetchLeaves())
  }, [dispatch])

  const handleRequestSubmit = (formData) => {
    dispatch(createLeave(formData))
    dispatch(fetchLeaves())
  }

  return (
    <>
      <Header />
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Approval Flow */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Approval Flow</h2>
          <div className="flex items-center justify-between">
            {APPROVAL_FLOW.map((step, idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-medium shadow">
                    {step[0]}
                  </div>
                  <span className="text-sm mt-2">{step}</span>
                </div>
                {idx < APPROVAL_FLOW.length - 1 && (
                  <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Leaves Table */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Leave Requests <n />(
              <span className="text-sm text-gray-500">
                Total: {leaves?.count || 0}
              </span>
              )
            </h2>

            {user?.role === "employee" && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg shadow hover:bg-blue-700"
              >
                Request Leave
              </button>
            )}
          </div>

          <table className="w-full text-left table-fixed">
            <thead className="bg-gray-100 text-gray-600 text-sm">
              <tr>
                <th className="p-5 px-6 w-[25%]">Employee</th>
                <th className="p-5 px-6 w-[15%]">Start Date</th>
                <th className="p-5 px-6 w-[15%]">End Date</th>
                <th className="p-5 px-6 w-[20%]">Reason</th>
                <th className="p-5 px-6 w-[10%]">Approver</th>
                <th className="p-5 px-6 w-[10%]">Status</th>
              </tr>
            </thead>

            <tbody className="text-sm">
              {leaves.leaves?.length > 0 ? (
                leaves.leaves?.map((lv, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-3 px-6">
                      <div className="flex items-center space-x-3">
                        {lv.employeeId?.profileImage ? (
                          <img
                            src={`http://localhost:5001/uploads/${lv.employeeId?.profileImage
                              .replace(/^src\\uploads\\/, "")
                              .replace(/\\/g, "/")}`}
                            alt={lv.employeeId?.name}
                            className="w-10 h-10 rounded-full border"
                          />
                        ) : (
                          <CircleUser className="w-10 h-10 text-gray-300 opacity-80" />
                        )}

                        <div>
                          <Link
                            to={`/leaves/${lv._id}`}
                            className="font-semibold text-blue-600 hover:underline"
                          >
                            {lv.employeeId?.name || "—"}
                          </Link>
                          <p className="text-xs text-gray-500">
                            {lv.employeeId?.role || "Employee"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Start Date */}
                    <td className="p-3 px-6">
                      {new Date(lv.startDate).toLocaleDateString()}
                    </td>

                    {/* End Date */}
                    <td className="p-3 px-6">
                      {new Date(lv.endDate).toLocaleDateString()}
                    </td>

                    {/* Reason */}
                    <td className="p-3 px-6 break-words">{lv.reason}</td>

                    {/* Current Approver */}
                    <td className="p-3 px-6">{lv.currentApprover || "—"}</td>

                    {/* Status Badge */}
                    <td className="p-3 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          lv.status === "approved"
                            ? "bg-green-100 text-green-600"
                            : lv.status === "rejected"
                            ? "bg-red-100 text-red-600"
                            : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {lv.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 py-6">
                    No leave requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Leave Request Modal */}
        <LeaveRequestModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleRequestSubmit}
        />
      </div>
    </>
  )
}

export default LeavelistPage
