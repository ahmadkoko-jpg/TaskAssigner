import { useMemo } from 'react'
import Navbar from '../components/Navbar.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { useTasks } from '../context/TaskContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function EmployeeDashboard() {
  const { user } = useAuth()
  const { tasksForUser, updateStatus } = useTasks()
  const myTasks = tasksForUser(user.id)


  const groups = useMemo(() => {
    return {
      open: myTasks.filter((t) => t.status === 'open'),
      'in-progress': myTasks.filter((t) => t.status === 'in-progress'),
      done: myTasks.filter((t) => t.status === 'done'),
    }
  }, [myTasks])

 return (
  <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-zinc-900 text-white">
    <Navbar />

    <main className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            My Tasks
          </h1>

          <p className="text-zinc-400 mt-2">
            Welcome back, <span className="text-white font-semibold">{user.name}</span>
          </p>
        </div>

        <div className="flex gap-3">

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-3 text-center">
            <p className="text-2xl font-bold">{myTasks.length}</p>
            <span className="text-xs text-zinc-400 uppercase">
              Total
            </span>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-3 text-center">
            <p className="text-2xl font-bold text-green-400">
              {groups.done.length}
            </p>

            <span className="text-xs text-zinc-400 uppercase">
              Completed
            </span>
          </div>

        </div>

      </div>

      {myTasks.length === 0 ? (

        <div className="bg-zinc-900 border border-dashed border-zinc-700 rounded-2xl p-16 text-center">

          <h2 className="text-xl font-semibold mb-2">
            No Tasks Assigned
          </h2>

          <p className="text-zinc-400">
            Your manager hasn't assigned any tasks yet.
          </p>

        </div>

      ) : (

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Open */}
          {["open", "in-progress", "done"].map((status) => (

            <div
              key={status}
              className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-5"
            >

              <div className="flex items-center justify-between mb-5">

                <h3 className="font-bold capitalize">
                  {status.replace("-", " ")}
                </h3>

                <span className="bg-zinc-800 px-3 py-1 rounded-full text-sm">
                  {groups[status].length}
                </span>

              </div>

              <div className="space-y-4">

                {groups[status].length === 0 ? (

                  <div className="text-center text-zinc-500 py-10 text-sm">
                    No Tasks
                  </div>

                ) : (

                  groups[status].map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={updateStatus}
                    />
                  ))

                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </main>
  </div>
)
}
