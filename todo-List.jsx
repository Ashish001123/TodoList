import React from "react";
import "../components/todo-List.css";
import TodoItem from "./todoItem";
function ToDoList() {
    const [items, setItems] = React.useState([]);
    const [inputValue, setInputValue] = React.useState("");
    function handleChange(event){
        setInputValue(event.target.value);
    }

    function addItems(){
        setItems([...items, inputValue]);
        setInputValue("");
    }

    function handleChecked(id){
        setItems(prevItems => {
            return prevItems.filter((item, index) => {
                return index !== id;
            });
        });
    }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input type="text" value={inputValue} onChange={handleChange} />
        <button onClick={addItems}>
          <span>Add</span>
        </button>
      </div>
      <div>
        <ul>
          {items.map((item, index) => (
            <TodoItem 
                key={index}
                id={index}
                item={item}
                onChecked={handleChecked}
             />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ToDoList;