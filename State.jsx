
import React from "react";

function strike(){
    document.getElementById("myHeading").style.textDecoration = "line-through";
}

function unStrike(){
    document.getElementById("myHeading").style.textDecoration = "none";
}

const style = {
    button: {
        backgroundColor: "blue",
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginLeft: "20px"
    } 
}
function State(){
    // var isDone = false;
    // return <h1 style={{textDecoration: isDone ? "line-through" : "none"}}>Hello, State!</h1>;
   return (
     <div>
         <h1 id="myHeading">Hello, State!</h1>
         <button onClick={strike} style={style.button}>Strike Through</button>
         <button onClick={unStrike} style={style.button}>Unstrike Through</button>
    </div>
   )
}

export default State;