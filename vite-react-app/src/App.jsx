import React, { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main className="container">
      <h1>Vite + React Demo</h1>
      <p>This demo shows a simple counter and a SPA-friendly build for Apache/Nginx.</p>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
    </main>
  )
}
