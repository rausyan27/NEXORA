
import { useState } from 'react'

function TodoList() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  function addTask() {
    if (input.trim() === '') return

    setTasks([...tasks, {
      id: Date.now(),
      text: input,
      completed: false
    }])

    setInput('')
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="mx-auto mt-8 max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
        NEXORA Experiment
      </p>

      <h2 className="mt-3 text-2xl font-bold text-slate-900">
        To-Do List
      </h2>

      <div className="mt-6 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tulis tugas..."
          className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
        />

        <button
          onClick={addTask}
          className="rounded-xl bg-indigo-600 px-4 font-semibold text-white hover:bg-indigo-700"
        >
          Tambah
        </button>
      </div>

      <ul className="mt-6 space-y-3">
        {tasks.map(task => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
          >
            <label className="flex min-w-0 flex-1 items-center gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span className={task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}>
                {task.text}
              </span>
            </label>

            <button
              onClick={() => deleteTask(task.id)}
              className="text-sm font-semibold text-red-500 hover:text-red-700"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm text-slate-500">
        Total tugas: {tasks.length}
      </p>
    </div>
  )
}

export default TodoList
