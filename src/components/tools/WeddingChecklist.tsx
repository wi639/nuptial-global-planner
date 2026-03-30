import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, ListTodo, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  category: string;
}

const initialTodos: Todo[] = [
  { id: '1', text: 'Determine wedding budget', completed: true, category: 'Finance' },
  { id: '2', text: 'Create guest list', completed: false, category: 'Guest List' },
  { id: '3', text: 'Select venue and date', completed: false, category: 'Venue' },
  { id: '4', text: 'Hire wedding planner', completed: true, category: 'Planning' },
  { id: '5', text: 'Book photographer and videographer', completed: false, category: 'Vendors' },
  { id: '6', text: 'Choose wedding colors and theme', completed: false, category: 'Design' },
];

const WeddingChecklist = () => {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTodo, setNewTodo] = useState('');

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    const todo = todos.find(t => t.id === id);
    if (!todo?.completed) toast.success("Task marked as completed!");
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const item: Todo = {
      id: Date.now().toString(),
      text: newTodo,
      completed: false,
      category: 'Personal'
    };
    setTodos([item, ...todos]);
    setNewTodo('');
    toast.success("New task added to your checklist");
  };

  const removeTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
    toast.error("Task removed");
  };

  const completedCount = todos.filter(t => t.completed).length;
  const progress = (completedCount / todos.length) * 100;

  return (
    <section id="tools" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-2xl overflow-hidden">
          <div className="bg-slate-900 p-8 md:p-12 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/10 rounded-2xl">
                <ListTodo className="w-8 h-8 text-pink-300" />
              </div>
              <div>
                <h2 className="text-3xl font-serif">Wedding Checklist</h2>
                <p className="text-white/60">Stay organized on your journey to I Do</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm mb-1">
                <span>Overall Progress</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-pink-400"
                />
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <form onSubmit={addTodo} className="flex gap-4 mb-8">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add a new wedding task..."
                className="flex-grow px-6 py-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-pink-300 focus:ring-4 focus:ring-pink-50 transition-all outline-none"
              />
              <button 
                type="submit"
                className="p-4 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors"
              >
                <Plus className="w-6 h-6" />
              </button>
            </form>

            <div className="space-y-4">
              {todos.map((todo) => (
                <motion.div
                  layout
                  key={todo.id}
                  className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${
                    todo.completed ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-100 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleTodo(todo.id)}
                      className={`transition-colors ${todo.completed ? 'text-green-500' : 'text-slate-300 hover:text-pink-400'}`}
                    >
                      {todo.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                    </button>
                    <div>
                      <p className={`font-medium ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                        {todo.text}
                      </p>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                        {todo.category}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeTodo(todo.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingChecklist;