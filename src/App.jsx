import { useRef, useState } from 'react';
import './app.css';

function App() {
  const [todos, setTodos] = useState([]);

  const inputRef = useRef();

  const handleAddTodo = () => {
    const text = inputRef.current.value;
    if (text.trim() === '') {
      return;
    }
    const newItem = { completed: false, text };
    setTodos([...todos, newItem]);
    inputRef.current.value = '';
  };

  const handleItemDone = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const handleDeleteItem = (indexToDelete) => {
    const newTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(newTodos);
  };

  return (
    <div className="app">
      <h2>To Do List</h2>

      <input ref={inputRef} placeholder='Enter your item...' />
      <button onClick={handleAddTodo} className='button'>Add</button>
      <div className="to-do-container">
        <ul>
          {todos.map((item, index) => {
            return (
              <div key={index} className='dd'>
                <li
                  className={item.completed ? 'done' : ''}
                  onClick={() => handleItemDone(index)}
                >
                  {item.text}
                </li>
                <span onClick={() => handleDeleteItem(index)} className='ddd'>❌</span>
              </div>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default App;