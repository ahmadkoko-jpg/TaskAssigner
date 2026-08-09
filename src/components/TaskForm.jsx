import { useState } from 'react'
import { useTasks } from '../context/TaskContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function TaskForm({ onCreated }) {
  const { createTask, employees } = useTasks()
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [assigneeId, setAssigneeId] = useState(employees[0]?.id || '')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !assigneeId) return

    const task = createTask({
      title: title.trim(),
      description: description.trim(),
      assigneeId,
      dueDate,
      createdBy: user.id,
    })

    // setConfirmed(task.ticketNo)
    setTitle('')
    setDescription('')
    setDueDate('')
    if (onCreated) onCreated(task)
    setTimeout(() => setConfirmed(null), 2500)
  }

  return (
  <form
    onSubmit={handleSubmit}
    className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-2xl"
  >
    <div className="mb-6">
      <h2 className="text-xl font-bold text-white">
        Create New Task
      </h2>

      <p className="text-sm text-zinc-400 mt-1">
        Assign work to your employees.
      </p>
    </div>

    <div className="space-y-5">

      {/* Title */}
      <div>
        <label className="block text-sm text-zinc-300 mb-2">
          Task Title
        </label>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter task title..."
          className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm text-zinc-300 mb-2">
          Description
        </label>

        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the task..."
          className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 outline-none resize-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
        />
      </div>

      {/* Employee */}
      <div>
        <label className="block text-sm text-zinc-300 mb-2">
          Assign Employee
        </label>

        <select
          value={assigneeId}
          onChange={(e) => setAssigneeId(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-white transition-all"
        >
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name}
            </option>
          ))}
        </select>
      </div>

      {/* Due Date */}
      <div>
        <label className="block text-sm text-zinc-300 mb-2">
          Due Date
        </label>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-white transition-all"
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 hover:scale-[1.02] active:scale-95"
      >
        + Create Task
      </button>

    </div>
  </form>
)
}
