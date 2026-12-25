
import { ListTodo, Plus, Sparkle, Check, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("my-tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Add a new task
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  };

  //Save tasks in Local Storage
  useEffect(() => {
    localStorage.setItem("my-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completed = tasks.filter((item) => item.completed).length;
  const pending = tasks.length - completed;

  // Mark task as completed
  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f5f4fc] flex items-center justify-center p-5">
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

        {/* Input Section  */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">

          <input
            type="text"
            placeholder="What needs to be done?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
            className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
          />

          <button
            onClick={addTask}
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition shadow-lg shadow-purple-200"
          >
            <Plus size={19} />
            Add Task
          </button>
        </div>

        {/* Statistics : How many tasks are completed & how many are still incomplete*/}
        <div className="grid grid-cols-3 gap-3 mb-9">

          {/* Total tasks : total todo's */}
          <div className="bg-purple-50 rounded-2xl p-4 text-center">
            <p className="text-xs text-purple-500 font-medium">Total</p>
            <h2 className="text-2xl font-bold text-purple-700 mt-1">
              {tasks.length}
            </h2>
          </div>

          {/* Pending tasks */}
          <div className="bg-orange-50 rounded-2xl p-4 text-center">
            <p className="text-xs text-orange-500 font-medium">Pending</p>
            <h2 className="text-2xl font-bold text-orange-600 mt-1">
              {pending}
            </h2>
          </div>

          {/* Completed task */}
          <div className="bg-green-50 rounded-2xl p-4 text-center">
            <p className="text-xs text-green-600 font-medium">Completed</p>
            <h2 className="text-2xl font-bold text-green-600 mt-1">
              {completed}
            </h2>
          </div>

        </div>

        {/* Its time to create task  task list*/}

        <div>

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-bold text-gray-800">
              Your Tasks
            </h2>

            <span className="text-xs text-gray-400">
              {pending} remaining
            </span>
          </div>

          {/* Logical part */}

          {tasks.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">

              <ListTodo
                size={35}
                className="mx-auto text-purple-400 mb-3"
              />

              <h2 className="font-semibold text-gray-700">
                No tasks yet!
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Add your first task and get started.
              </p>
            </div>
          ) : (
            <div className="space-y-3">

              {tasks.map((item) => (

                <div
                  key={item.id}
                  className="flex items-center gap-3 p-4 border border-gray-100 rounded-xl hover:border-purple-200 hover:bg-purple-50/30 transition"
                >

                  {/* Complete Button */}
                  <button
                    onClick={() => toggleTask(item.id)}
                    aria-label="Toggle task completion"
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition ${item.completed
                        ? "bg-purple-600 border-purple-600 text-white"
                        : "border-gray-300 hover:border-purple-500"
                      }`}
                  >
                    {item.completed && <Check size={15} />}
                  </button>

                  {/* Task Title */}
                  <span
                    className={`flex-1 min-w-0 text-sm font-medium break-words ${item.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                      }`}
                  >
                    {item.title}
                  </span>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteTask(item.id)}
                    aria-label="Delete task"
                    className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              ))}

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center border-t border-gray-100 mt-8 pt-6">
          <p className="text-xs text-gray-400">
            Made with focus and consistency ✨
          </p>
        </div>

      </div>
    </div>
  );
}
