function App() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Tailwind CSS is Working!
      </h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700">If you see styled text, Tailwind is working!</p>
        <button className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Test Button
        </button>
      </div>
    </div>
  )
}

export default App