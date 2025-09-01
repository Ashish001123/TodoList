import React ,{ useState } from "react";
import "../components/todo-List.css";

function TodoItem(props) {

  return(
   <div onClick={ () =>{
     props.onChecked(props.id);
   }}>
      <li>
      {props.item}
    </li>
   </div>
  )
}

export default TodoItem;
