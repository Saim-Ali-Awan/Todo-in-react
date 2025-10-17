import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Import uuidv4 for unique IDs
import Navbar from './components/Navbar';
import { FaPlus } from 'react-icons/fa';
import { AiOutlineDelete } from 'react-icons/ai';
import { BsPen } from 'react-icons/bs';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState(() => {
    // Load todos from localStorage on mount
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // Trigger the loaded state when the component mounts
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Save todos to localStorage
  const saveToLS = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  const handleAdd = () => {
    if (todo.trim()) {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      setTodo('');
      saveToLS();
    }
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleEdit = (id) => {
    const todoToEdit = todos.find((item) => item.id === id);
    if (todoToEdit) {
      setTodo(todoToEdit.todo);
      setTodos(todos.filter((item) => item.id !== id)); // Remove the todo being edited
      saveToLS();
    }
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
    saveToLS();
  };

  return (
    <>
      {/* Navbar with loading transition */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        <Navbar />
      </div>

      {/* Main container with loading transition */}
      <div
        className={`mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-white shadow-xl shadow-gray-100 min-h-[80vh] md:w-[35%] overflow-y-auto transition-all duration-500 ease-in-out ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        <div className="addTodo text-center">
          <h2 className="text-xl font-semibold">Add Tasks</h2>
          <div className="flex mt-2">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="Add a new task..."
              className={`w-full rounded-full border-2 border-gray-300 px-5 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-2 focus:ring-black/20 hover:border-black transition-all duration-300 ease-in-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            />
            <button
              onClick={handleAdd}
              className="bg-black mx-2 flex items-center rounded-full hover:bg-gray-800 disabled:bg-gray-500 p-4 py-2 text-sm font-[400] text-white transition-all duration-300 ease-in-out"
            >
              <FaPlus className="" />
            </button>
          </div>
          <h2 className="mt-3 font-semibold text-left text-xl">Your Tasks</h2>
          <div className="todos">
            {todos.map((item) => (
              <div
                key={item.id}
                className={`todo flex justify-between text-left border-b-[1px] border-black mt-4 p-2 cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-1  hover:shadow-xl hover:shadow-gray-100  ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <div className="todo-text">{item.todo}</div>
                <div className="buttons flex">
                  <button
                    onClick={() => handleEdit(item.id)}
                    className="bg-black mx-1 flex items-center rounded-full hover:bg-gray-800 disabled:bg-gray-500 p-4 py-2 text-sm font-[400] text-white transition-all duration-300 ease-in-out"
                  >
                    <BsPen className="" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-black mx-1 flex items-center rounded-full hover:bg-gray-800 disabled:bg-gray-500 p-4 py-2 text-sm font-[400] text-white transition-all duration-300 ease-in-out"
                  >
                    <AiOutlineDelete className="" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;