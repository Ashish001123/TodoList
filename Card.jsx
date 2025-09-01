
import React from "react";
import "../components/card.css";

function Card(props){
    return(
            <div className="card">
                <div className="info">
                    <h2>{props.name}</h2>
                    <p>{props.phone}</p>
                    <p>{props.email}</p>
                </div>
                <img src={props.imgURL} alt="Profile Picture" />
            </div>
    )
}

export default Card;