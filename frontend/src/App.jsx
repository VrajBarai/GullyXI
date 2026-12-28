import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('Connecting...')

  useEffect(() => {
    fetch('/api/health')
      .then(response => {
        if (!response.ok) {
          throw new Error('Request failed')
        }
        return response.json()
      })
      .then(data => setStatus(data.status))
      .catch(() => setStatus('Disconnected'))
  }, [])

  return (
    <main>
      <h1>GullyXI</h1>
      <p>Live Cricket Scoring and Tournament Management</p>
      <p>Backend Status: {status}</p>
    </main>
  )
}

export default App