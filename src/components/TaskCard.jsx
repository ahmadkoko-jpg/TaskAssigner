import { formatDate } from '../utils/storage'

const PRIORITY_STYLES = {
  high: 'bg-rust/20 text-rust border-rust/40',
  medium: 'bg-amber/20 text-amber border-amber/40',
  low: 'bg-sage/20 text-sage border-sage/40',
}

const STATUS_LABEL = {
  open: 'Open',
  'in-progress': 'In Progress',
  done: 'Done',
}

export default function TaskCard({ task, onStatusChange, onDelete }) {
  return (
  <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:border-zinc-700 transition-all duration-300">

    {/* Header */}
    <div className="flex items-start justify-between gap-4">

      <div>
        <p className="text-[11px] uppercase tracking-[2px] text-zinc-500">
          Ticket #{task.ticketNo}
        </p>

        <h3 className="text-xl font-bold text-white mt-1">
          {task.title}
        </h3>
      </div>

      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold border ${
          PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium
        }`}
      >
        {task.priority}
      </span>

    </div>

    {/* Description */}
    {task.description && (
      <p className="text-zinc-400 text-sm mt-4 leading-6">
        {task.description}
      </p>
    )}

    {/* Dates */}
    <div className="mt-5 space-y-2 text-xs text-zinc-500 border-t border-zinc-800 pt-4">

      {task.dueDate && (
        <div className="flex justify-between">
          <span>Due Date</span>
          <span className="text-zinc-300">
            {formatDate(task.dueDate)}
          </span>
        </div>
      )}

      <div className="flex justify-between">
        <span>Created</span>
        <span className="text-zinc-300">
          {formatDate(task.createdAt)}
        </span>
      </div>

    </div>

    {/* Footer */}
    <div className="flex items-center justify-between mt-6">

      {onStatusChange ? (
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-white transition-all"
        >
          <option value="open">🟢 Open</option>
          <option value="in-progress">🟡 In Progress</option>
          <option value="done">🔵 Done</option>
        </select>
      ) : (
        <span className="text-sm font-semibold text-white">
          {STATUS_LABEL[task.status]}
        </span>
      )}

      {onDelete && (
        <button
          onClick={() => onDelete(task.id)}
          className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          Delete
        </button>
      )}

    </div>

  </div>
)
  
}
