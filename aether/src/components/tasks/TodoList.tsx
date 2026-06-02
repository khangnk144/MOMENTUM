import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Check } from 'lucide-react';
import { useTaskStore } from '../../stores/taskStore';

export function TodoList() {
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [newTodo, setNewTodo] = useState('');

  const handleAddTask = (event?: React.FormEvent) => {
    event?.preventDefault();
    if (newTodo.trim()) {
      addTask(newTodo.trim());
      setNewTodo('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-full sm:w-80 hover:bg-white/15 transition-all duration-300"
    >
      <h3 className="text-white/90 text-xl mb-4 font-light">Today's Tasks</h3>

      <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 py-2 text-white placeholder:text-white/40 text-sm focus:outline-none focus:bg-white/15 focus:border-white/30"
        />
        <button
          type="submit"
          className="bg-cyan-500/80 hover:bg-cyan-500 rounded-2xl w-10 h-10 flex items-center justify-center transition-all duration-200"
          title="Add task"
        >
          <Plus className="w-5 h-5 text-white" />
        </button>
      </form>

      <div className="space-y-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
        {tasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 px-4 py-8 text-center text-sm text-white/45">
            No tasks yet
          </div>
        ) : (
          <AnimatePresence>
            {tasks.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-3 bg-white/10 rounded-2xl px-4 py-3 group"
            >
              <button
                onClick={() => toggleTask(todo.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  todo.completed
                    ? 'bg-emerald-500 border-emerald-500'
                    : 'border-white/40 hover:border-white/60'
                }`}
              >
                {todo.completed && <Check className="w-3 h-3 text-white" />}
              </button>
              <span
                className={`flex-1 text-sm transition-all duration-200 ${
                  todo.completed ? 'text-white/40 line-through' : 'text-white/90'
                } break-words`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => deleteTask(todo.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <X className="w-4 h-4 text-white/60 hover:text-white" />
              </button>
            </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}
