"use client";

import { useState, useTransition } from "react";
import { CiEdit } from "react-icons/ci";
import { FaDeleteLeft } from "react-icons/fa6";
import { formActions } from "../server-actions/page";

export default function Main() {
  const [pending, startTransition] = useTransition();
  const [state, setState] = useState([]);
  const [task, setTask] = useState("");
  const [editIdx, setEditIdx] = useState(null);
  const [editbtn, setEditBtn] = useState(false);
  const handleFornAction = (formData) => {
    startTransition(async () => {
      if (task === "") return;
      if (editbtn) {
        const temp = [...state];
        temp[editIdx] = { ...temp[editIdx], name: task };
        setState(temp);

        setTask("");
        setEditIdx(null);
        setEditBtn(false);
      } else {
        const response = await formActions(formData);
        setState((prev) => [...prev, ...response]);
        setTask("");
      }
    });
  };
  const handleDeleteTodo = (i) => {
    setState((prev) => prev.filter((_, val) => val !== i));
  };

  const handleEdit = (name, i) => {
    setTask(name);
    setEditIdx(i);
    setEditBtn(true);
  };

  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="p-6 overflow-auto bg-white shadow-2xl rounded-xl w-80 h-96">
        {/* Header */}
        <p className="pb-2 mb-4 font-sans text-2xl font-bold text-gray-800 border-b border-gray-300">
          Todo App
        </p>

        {/* Input Form */}
        <form
          action={handleFornAction}
          className="flex items-center gap-2 mb-5"
        >
          <input
            type="text"
            name="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter your task..."
            className="flex-1 px-3 py-2 text-sm text-gray-700 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="px-3 py-2 text-white transition-colors bg-indigo-500 rounded-md hover:bg-indigo-600"
          >
            {editbtn ? "Edit" : "Add"}
          </button>
        </form>

        {/* Todo List */}
        <ul className="space-y-4">
          {state.map((todo, i) => (
            <li
              key={i}
              className="flex items-center justify-between px-4 py-3 transition-all bg-gray-100 rounded-lg shadow-md hover:shadow-lg"
            >
              <p className="font-medium text-gray-700">{todo.name}</p>

              <div className="flex items-center gap-3">
                <button
                  className="text-blue-500 transition-colors hover:text-blue-700"
                  onClick={() => handleEdit(todo.name, i)}
                >
                  <CiEdit size={20} />
                </button>
                <button
                  onClick={() => handleDeleteTodo(i)}
                  className="p-2 text-white transition-colors bg-red-500 rounded-md hover:bg-red-600"
                >
                  <FaDeleteLeft size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
