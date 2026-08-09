import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import TaskForm from '../components/TaskForm.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { useTasks } from '../context/TaskContext.jsx'

export default function AdminDashboard() {
  const { tasks, deleteTask, employees } = useTasks()
  const [filter, setFilter] = useState('all')

  const nameById = useMemo(() => {
    const map = {}
    employees.forEach((e) => (map[e.id] = e.name))
    return map
  }, [employees])

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.assigneeId === filter)

  const counts = useMemo(() => {
    return {
      open: tasks.filter((t) => t.status === 'open').length,
      inProgress: tasks.filter((t) => t.status === 'in-progress').length,
      done: tasks.filter((t) => t.status === 'done').length,
    }
  }, [tasks])

  return (
  <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-zinc-900 text-white">
    <Navbar />

    <main className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-[330px_1fr] gap-8">

      {/* Left Side */}
      <div className="space-y-6">

        <TaskForm />

        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-bold mb-5">
            Floor Status
          </h3>

          <div className="space-y-4">

            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="text-zinc-400">Open Tasks</span>

              <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-lg font-semibold">
                {counts.open}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="text-zinc-400">
                In Progress
              </span>

              <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-lg font-semibold">
                {counts.inProgress}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-zinc-400">
                Completed
              </span>

              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg font-semibold">
                {counts.done}
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Right Side */}
      <div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

          <h2 className="text-3xl font-bold">
            All Tickets
          </h2>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-white transition-all"
          >
            <option value="all">Every Employee</option>

            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>

        </div>

        {filtered.length === 0 ? (

          <div className="bg-zinc-900 border border-dashed border-zinc-700 rounded-2xl p-14 text-center">

            <h3 className="text-lg font-semibold mb-2">
              No Tickets Found
            </h3>

            <p className="text-zinc-400">
              Create your first task from the left panel.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                assigneeName={nameById[task.assigneeId]}
                showAssignee
                onDelete={deleteTask}
              />
            ))}

          </div>

        )}

      </div>

    </main>
  </div>
)
  
}
