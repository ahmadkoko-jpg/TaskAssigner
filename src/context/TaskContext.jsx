import { createContext, useContext, useEffect, useState } from 'react'
import { getTasks, saveTasks, nextTicketId, getUsers } from '../utils/storage'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    setTasks(getTasks())
  }, [])

  function persist(next) {
    setTasks(next)
    saveTasks(next)
  }

  function createTask({ title, description, assigneeId, dueDate, createdBy }) {
    const ticketNo = nextTicketId()
    const newTask = {
      id: `t-${Date.now()}`,
      ticketNo,
      title,
      description,
      assigneeId,

      dueDate,
      status: 'open',
      createdBy,
      createdAt: new Date().toISOString(),
    }
    const next = [newTask, ...tasks]
    persist(next)
    return newTask
  }

  function updateStatus(taskId, status) {
    const next = tasks.map((t) => (t.id === taskId ? { ...t, status } : t))
    persist(next)
  }

  function deleteTask(taskId) {
    persist(tasks.filter((t) => t.id !== taskId))
  }

  function tasksForUser(userId) {
    return tasks.filter((t) => t.assigneeId === userId)
  }

  const employees = getUsers().filter((u) => u.role === 'employee')

  return (
    <TaskContext.Provider
      value={{ tasks, createTask, updateStatus, deleteTask, tasksForUser, employees }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}
