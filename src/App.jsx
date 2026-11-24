
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import FetchData from './components/FetchData'

function App() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          NEXORA React Integration
        </p>

        <h2 className="mt-4 text-3xl font-bold text-slate-900">
          React is Connected!
        </h2>

        <p className="mt-3 text-slate-500">
          NEXORA is now running with React.
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <Counter />
        <TodoList />
        <FetchData />
      </div>
    </section>
  )
}

export default App
