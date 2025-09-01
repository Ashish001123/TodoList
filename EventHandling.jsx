
// import React, { useState } from "react";

// const styles = {
//   container: {
//     width: "min(460px, 92%)",
//     margin: "6vh auto",
//     padding: 28,
//     borderRadius: 14,
//     background:
//       "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
//     backdropFilter: "blur(8px)",
//     boxShadow: "0 8px 30px rgba(2,6,23,0.6)",
//     border: "1px solid rgba(255,255,255,0.03)",
//     display: "grid",
//     gap: 16,
//     height: "fit-content",
//   },
//   h1: {
//     margin: 0,
//     fontSize: "1.6rem",
//     textAlign: "center",
//   },
//   form: {
//     display: "flex",
//     gap: 10,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   input: {
//     flex: 1,
//     padding: "12px 14px",
//     borderRadius: 10,
//     border: "1px solid rgba(255,255,255,0.2)",
//     background: "rgba(255,255,255,0.05)",
//     outline: "none",
//     fontSize: "1rem",
//     transition: "all 0.2s ease",
//   },
//   inputFocus: {
//     border: "1px solid #60a5fa", // blue border on focus
//     boxShadow: "0 0 0 3px rgba(96,165,250,0.3)",
//   },
//   button: {
//     padding: "12px 18px",
//     borderRadius: 10,
//     border: "none",
//     cursor: "pointer",
//     background: "white",
//     color: "black",
//     fontWeight: 600,
//     transition: "all 0.2s ease",
//   },
//   buttonHover: {
//     padding: "12px 18px",
//     borderRadius: 10,
//     border: "none",
//     cursor: "pointer",
//     backgroundColor: "black",
//     color: "white",
//     fontWeight: 600,
//     transition: "all 0.2s ease",
//   },
// };


// function EventHandling(){

//     const [Heading , setHeading] = useState("Hello");
//     const [mouseOver , setMouseOver] = useState(false);
//     const [inputText , setInputText] = useState("");
//     const [submittedText , setSubmittedText] = useState({name: "", fullname: "" , email: ""});
//     const [fullname , setFullname] = useState("");
//     const [email , setEmail] = useState("");

//     function handleClick(event){
//         setHeading("Submitted");
//         setSubmittedText({name: inputText, fullname: fullname, email: email});
//         event.preventDefault();

//     }

//     function handleMouseOver(){
//         setMouseOver(true);
//     }
//     function handleMouseOut(){
//         setMouseOver(false);
//     }

//     function handleChange(event){
//         setInputText(event.target.value);
//     }
//     function handleChangeFullname(event){
//         setFullname(event.target.value);
//     }

//     function handleChangeEmail(event){
//         setEmail(event.target.value);
//     }

//     return(
//         <div className="container" style={styles.container}>
//             <h1 style={styles.h1}>{Heading} {submittedText.name} {submittedText.fullname} {submittedText.email}</h1>
//             <form action="" onSubmit={handleClick}>
//                 <input onChange={handleChange}  type="text" style={styles.input} placeholder="Whats your name?" value={inputText} />
//                 <input onChange={handleChangeFullname}  type="text" style={styles.input} placeholder="Whats your last name?" value={fullname} />
//                 <input onChange={handleChangeEmail}  type="email" style={styles.input} placeholder="Whats your email?" value={email} />
//                 <button onClick={handleClick} style={mouseOver ? styles.buttonHover : styles.button}
//                 onMouseOver={handleMouseOver}
//                 type="submit"
//                 onMouseOut={handleMouseOut}
//                 >Submit</button>
//             </form>
//         </div>
//     )
// }

// export default EventHandling;





import React, { useState } from "react";
const styles = {
  container: {
    maxWidth: "460px",
    margin: "6vh auto",
    padding: "28px",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    border: "1px solid rgba(255,255,255,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    fontFamily: "system-ui, sans-serif",
  },
  heading: {
    margin: 0,
    fontSize: "1.8rem",
    textAlign: "center",
    fontWeight: 600,
    color: "#111",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(0,0,0,0.2)",
    background: "rgba(255,255,255,0.9)",
    outline: "none",
    fontSize: "1rem",
    transition: "all 0.25s ease",
  },
  inputFocus: {
    border: "1px solid #2563eb", // Tailwind’s blue-600
    boxShadow: "0 0 0 4px rgba(37,99,235,0.25)",
  },
  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#2563eb",
    color: "white",
    fontWeight: 600,
    fontSize: "1rem",
    transition: "all 0.25s ease",
  },
  buttonHover: {
    background: "#1e40af", // darker blue
  },
};

function EventHandling() {
  const [heading, setHeading] = useState("Hello");
  const [formData, setFormData] = useState({ name: "", fullname: "", email: "" });
  const [submitted, setSubmitted] = useState(null);
  const [hover, setHover] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => {
       if(name === "name"){
           return{
               name : value,
               fullname: prev.fullname,
               email: prev.email
           }
       }else if(name === "fullname"){
           return{
               name: prev.name,
               fullname: value,
               email: prev.email
           }
       }else if(name === "email"){
           return{
               name: prev.name,
               fullname: prev.fullname,
               email: value
           }
       }    
    })
  }

  function handleSubmit(e) {
    e.preventDefault();
    setHeading("Submitted");
    setSubmitted(formData);
    setFormData({ name: "", fullname: "", email: "" });
  }
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        {heading}{" "}
        {submitted && (
          <span style={{ color: "#2563eb" }}>
            {submitted.name} {submitted.fullname} ({submitted.email})
          </span>
        )}
      </h1>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="What's your name?"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="fullname"
          placeholder="What's your last name?"
          value={formData.fullname}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="What's your email?"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <button
          type="submit"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            ...styles.button,
            ...(hover ? styles.buttonHover : {}),
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default EventHandling;
