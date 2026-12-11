import { Plus, Sparkle } from "lucide-react";

export default function App() {
  return (
    <div className='min-h-screen bg-[#f5f4fc] flex items-center justify-center p-5'>
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl shadow-purple-100/60 p-6 sm:p-10">

        {/* Header Section*/}
        <div className="text-center mb-9">
          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkle size={27} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight">
            My Tasks<span className="text-purple-600">.</span>
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Organize your day, one task at a time.
          </p>
        </div>

{/* TODO : Add onChange & onKeyDown logic */}

        {/* Input Section  */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">

          <input
            type='text'
            placeholder="What needs to be done?"
            className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
          />
        </div>

        <button
          className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition shadow-lg shadow-purple-200"
        >
          <Plus size={19}/>
          Add Task
        </button>


      </div>
    </div>
  )
}