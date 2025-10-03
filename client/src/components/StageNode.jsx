import React from "react"

export default function StageNode({ role, user, status, labelPosition, name }) {
  const statusClasses = {
    completed: " shadow-md shadow-[#31ED31]",
    current: "ring-2 ring-green-500 shadow-xl shadow-[#31ED31] animate-pulse",
    rejected: "ring-4 ring-red-500 shadow-lg shadow-red-400",
    upcoming: "ring-2 ring-gray-300 shadow-lg shadow-[#4D4D4D]",
  }
console.log(name)
  const labelColor =
    status === "completed"
      ? "text-black"
      : status === "current"
      ? "text-black font-semibold"
      : status === "rejected"
      ? "text-red-600 font-semibold"
      : "text-black"

  return (
    <div className="flex flex-col items-center relative shadow-red-400">
      {/* Avatar */}
      <div
        className={`w-[40px] h-[40px] rounded-full overflow-hidden bg-white flex items-center justify-center transition-all duration-300 ${statusClasses[status]}`}
      >
        {user?.profileImage ? (
          <img
            src={`http://localhost:5001/uploads/${user.profileImage}`}
            alt={user?.name || role}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-sm font-medium">{role[0]}</span>
        )}
      </div>

      {/* Label position */}
      {labelPosition === "bottom" && (
        <div
          className={`mt-2 text-sm absolute top-12 w-20 text-center  ${labelColor}`}
        >
          {name}
        </div>
      )}

      {labelPosition === "top" && (
        <div
          className={`mb-2 text-sm absolute -top-8 w-20 text-center ${labelColor}`}
        >
          {name}
        </div>
      )}
    </div>
  )
}
