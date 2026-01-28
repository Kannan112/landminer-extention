import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-[300px] h-[400px] bg-slate-900 text-white p-4 flex flex-col items-center justify-center font-sans">
      <h1 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
        LandMiner
      </h1>
      <p className="mb-6 text-slate-300 text-center text-sm">
        Chrome Extension initialized successfully.
      </p>

      <div className="card">
        <button
          onClick={() => setCount((count) => count + 1)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors font-medium"
        >
          count is {count}
        </button>
      </div>
    </div>
  )
}

export default App
