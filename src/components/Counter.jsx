
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
        NEXORA Experiment
      </p>

      <h2 className="mt-3 text-2xl font-bold text-slate-900">
        Counter
      </h2>

      <h1 className="my-8 text-6xl font-bold text-slate-800">
        {count}
      </h1>

      <div className="flex flex-wrap justify-center gap-3">

        <button
          onClick={() => setCount(count + 1)}
          className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          + Tambah
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="rounded-xl bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800"
        >
          - Kurang
        </button>

        <button
          onClick={() => setCount(0)}
          className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100"
        >
          Reset
        </button>

      </div>
    </div>
  )
}

export default Counter
