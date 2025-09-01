
import React , { useState } from "react";
import  reactDOM from "react-dom/client";

// var GETTIME = new Date().toLocaleTimeString();

 const styleObj = {
    button: {        backgroundColor: "#4CAF50",
       border: "none",
        color: "white",
       padding: "15px 32px",
       textAlign: "center",
       textDecoration: "none",
       display: "inline-block",
       margin: "4px 2px",
       cursor: "pointer",
       borderRadius: "5px",
       width: "350px",
       marginLeft: "20px",
       height: "85px",
       fontSize: "50px",
       alignItems: "right",
       fontWeight: "bold",
       textAlign: "center"
    },
    h1: {    
       margin: "20px 0",
         fontSize: "100px",
    }
}




function Hooks(){
    const state = React.useState(0);
    const [count, setCount] = state;

    function increaseCount() {
    setCount(count + 1);
    console.log(count);
}
   function decreaseCount() {
    setCount(count - 1);
    console.log(count);
   }
    //  function getTime() {
    //      setGETTIME(new Date().toLocaleTimeString());
    //  }

    return(
        <div className="hooks">
            <h1 style={styleObj.h1}>{count}</h1>
            {/* <button style={styleObj.button} onClick={increaseCount}>+</button> */}
            <button style={styleObj.button} onClick={increaseCount}>count +</button>
            <button style={styleObj.button} onClick={decreaseCount}>count -</button>
        </div>
    )
}


export default Hooks;


// import React , { usestate } from "react";
// import reactDOM from "react-dom/client";

// var currentTime = new Date().toLocaleTimeString();


// function Hooks(){
//     const state = React.useState("Click to Show current time");
//     const [currentTime , setTime] = state;

//     function getTime(){
//         setTime(new Date().toLocaleTimeString());
//     }

//     return(
//         <div className="hooks">
//             <h1 style={styleObj.h1}>{currentTime}</h1>
//             <button style={styleObj.button} onClick={getTime}>GET TIME</button>
//         </div>
//     )

// }

// export default Hooks;