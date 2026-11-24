
import { useState, useEffect } from 'react'

function FetchData() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    console.log('useEffect dijalankan')
    
    async function getUsers() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        )

        if (!response.ok) {
          throw new Error('Gagal mengambil data')
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getUsers()
  }, [])

  if (loading) {
    return <p className="mt-8 text-center">Loading data...</p>
  }

  if (error) {
    return <p className="mt-8 text-center text-red-500">{error}</p>
  }

  return (
    <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
        NEXORA Experiment
      </p>

      <h2 className="mt-3 text-2xl font-bold text-slate-900">
        User Data
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Total pengguna: {users.length}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {users.map(user => (
          <div
            key={user.id}
            className="rounded-xl border border-slate-200 p-4"
          >
            <h3 className="font-bold text-slate-800">
              {user.name}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {user.email}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              {user.company.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FetchData
