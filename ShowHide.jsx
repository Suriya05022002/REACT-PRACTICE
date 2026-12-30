// Next Task 06 – Conditional Rendering
// Beginner
// Folder: 06-CONDITIONAL-RENDERING

import { useState } from "react";

// import { useState } from "react";

// File: ShowHide.jsx
// Task: Show / Hide Message
// Requirements:
// 1. Create one button.
// 2. Initially message should be hidden.
// 3. Click Show → Display "Welcome to React".
// 4. Click Hide → Hide the message.
// 5. Use useState.
// 6. Use conditional rendering.
// 1. if / else

// function ShowHide() {
//   const isLogin = true;

//   if (isLogin) {
//     return <h1>Welcome User</h1>;
//   } else {
//     return <h1>Please Login</h1>;
//   }
// }

// function ShowHide()
// {
//     const isLogin=false;
//     return(
// { <>
// { isLogin ? "WelcomeUser": "Login"}
// </>
//     );
// }
// function ShowHide()
// {
//     const isLogin=true;
//     return(
//     <>
//     {isLogin && <h1>Hello</h1>}
//     </>)
// }

// export default ShowHide;

// // if/else
// import { useState } from "react";
// export default function Showhide() {
//   const [visible, setVisble] = useState(true);
//   const handleClick = () => {
//     setVisble(!visible);
//   };
//   let heading;
//   if (visible) {
//     heading = <h1>WELCOME</h1>;
//   } else {
//     heading = <h1>Thankyou</h1>;
//   }
//   return (
//     <>
//       {heading}
//       <button onClick={handleClick}>SHOW</button>
//     </>
//   );
// }

// Ternory Operater
// export default function ShowHide() {
//   const [visible, setVisible] = useState(true);
//   const handleClick = () => {
//     setVisible(!visible);
//   };
//   {
//     return (
//       <>
//         <button onClick={handleClick}>CLICK</button>
//         {visible ? <h1>WELCOME</h1> : <h1>Thankyou</h1>}
//       </>
//     );
//   }
// }

// &&operator
export default function ShowHide(){
  const [visible,setVisible]=useState(true);
  const handleClick =()=>
  {
    setVisible(!visible)

  }
  return(
  <>
  <button onClick ={handleClick}>Click</button>
  {visible && <h1>WELCOME</h1>}
  {!visible && <h1>THANKYOU</h1>}
  </>)
}
