
import React from "react";
import login from "./login";

function InputField(props) {
    return (
        <input type={props.type} placeholder={props.placeholder} />
    );
}

export default InputField;
