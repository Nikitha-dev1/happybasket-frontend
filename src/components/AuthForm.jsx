// // import { useLocation, Link } from "react-router-dom";
// // import "./AuthForm.css";
// // import {ToastContainer, toast} from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";


// // function AuthForm() {
// //   const location = useLocation();
// //   const isLogin = location.pathname === "/login";
 
// //   return (
// //     <div className="auth-container">
// //       <div className="auth-card">

// //         <div className="left-section">
// //           <h1>
// //             {isLogin ? "Welcome Back 👋" : "Create Account ✨"}
// //           </h1>

// //           <p>
// //             {isLogin
// //               ? "Login to continue shopping with HappyBasket."
// //               : "Join HappyBasket and enjoy fast grocery delivery."}
// //           </p>
// //         </div>

// //         <div className="right-section">
// //           <form>

// //             <div className="mb-3">
// //               <label>Email Address</label>
// //               <input
// //                 type="email"
// //                 className="form-control"
// //                 placeholder="Enter your email"
// //               />
// //             </div>

// //             <div className="mb-3">
// //               <label>Password</label>
// //               <input
// //                 type="password"
// //                 className="form-control"
// //                 placeholder="Enter your password"
// //               />
// //             </div>

// //             <button
// //               className="btn btn-success w-100"
// //               type="submit"
// //             >
// //               {isLogin ? "Login" : "Register"}
// //             </button>

// //           </form>

// //           <div className="auth-footer">
// //             {isLogin ? (
// //               <>
// //                 Don't have an account?{" "}
// //                 <Link to="/register">Register</Link>
// //               </>
// //             ) : (
// //               <>
// //                 Already have an account?{" "}
// //                 <Link to="/login">Login</Link>
// //               </>
// //             )}
// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// // export default AuthForm;


// import { useLocation, Link, useNavigate } from "react-router-dom";
// import "./AuthForm.css";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { useState } from "react";
// import { login, register } from "../services/authService";

// function AuthForm() {
//   const location = useLocation();
//   const isLogin = location.pathname === "/login";
//   const navigate =useNavigate();
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try{
//     if (isLogin) {
//       const response=await login({ email, password });
//       localStorage.setItem("token", response.token);
//       localStorage.setItem("user", JSON.stringify(response.user));
//       toast.success("Logged in successfully ✅");
//       setTimeout(() => {
//         navigate("/products");
//       }, 1500);
//     } else {
//       console.log({fullName,email,password
// });
//       await register({ fullName, email, password });
//       toast.success("Registered successfully ✅");
//     }
//   } catch (error) {
//      console.log("FULL ERROR:", error.response);
//       console.log("ERROR DATA:", error.response?.data);
//        toast.error(  error.response?.data?.message || JSON.stringify(error.response?.data) ||
//           "An error occurred." );
//         }
// };

//   return (
//     <div className="auth-container">
//       <ToastContainer
//         position="top-right"
//         autoClose={2000}
//         theme="colored"
//       />

//       <div className="auth-card">

//         <div className="left-section">
//           <h1>
//             {isLogin ? "Welcome Back 👋" : "Create Account ✨"}
//           </h1>

//           <p>
//             {isLogin
//               ? "Login to continue shopping with HappyBasket."
//               : "Join HappyBasket and enjoy fast grocery delivery."}
//           </p>
//         </div>

//         <div className="right-section">
//           <form onSubmit={handleSubmit}>
           
//            {!isLogin && (
//   <div className="mb-3">
//     <label>Full Name</label>

//     <input
//       type="text"
//       className="form-control"
//       value={fullName}
//       onChange={(e) => setFullName(e.target.value)}
//       placeholder="Enter your full name"
//       required
//     />
//   </div>
// )}
//             <div className="mb-3">
//               <label>Email Address</label>
//               <input
//                 type="email"
//                 className="form-control"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="mb-3">
//               <label>Password</label>
//               <input
//                 type="password"
//                 className="form-control"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <button
//               className="btn btn-success w-100"
//               type="submit"
//             >
//               {isLogin ? "Login" : "Register"}
//             </button>

//           </form>

//           <div className="auth-footer">
//             {isLogin ? (
//               <>
//                 Don't have an account?{" "}
//                 <Link to="/register">Register</Link>
//               </>
//             ) : (
//               <>
//                 Already have an account?{" "}
//                 <Link to="/login">Login</Link>
//               </>
//             )}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default AuthForm;




import { useLocation, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AuthForm.css";

import { login, register } from "../services/authService";

function AuthForm() {
  const location = useLocation();
  const navigate = useNavigate();

  const isLogin = location.pathname === "/login";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const response = await login({
          email,
          password,
        });

        const user = response.data;

        localStorage.setItem("token", user.token);
        localStorage.setItem("userName", user.name);
        localStorage.setItem("email", user.email);
        localStorage.setItem("role", user.role);

        toast.success("Logged in successfully ✅");
 

        console.log("Logged User:",user);
        console.log("Role:",user.role);
        setTimeout(() => {
          if(user.role === "Admin") {
            navigate("/admin");
          }else{
            navigate("/products");
          }
        }, 1500);

      } else {
        console.log("Register Payload:", {
          fullName,
          email,
          password,
        });

        const response = await register({
          fullName,
          email,
          password,
        });

        console.log("Register Response:", response.data);

        toast.success("Registered successfully ✅");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }

    } catch (error) {
      console.log("FULL ERROR:", error.response);
      console.log("ERROR DATA:", error.response?.data);

      toast.error(
        error.response?.data?.message ||
        "An error occurred. Please try again."
      );
    }
  };

  return (
    <div className="auth-container"
    style={{height:"100vh"}} >
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

      <div className="auth-card">

        <div className="left-section">
          <h1>
            {isLogin
              ? "Welcome Back 👋"
              : "Create Account ✨"}
          </h1>

          <p>
            {isLogin
              ? "Login to continue shopping with HappyBasket."
              : "Join HappyBasket and enjoy fast grocery delivery."}
          </p>
        </div>

        <div className="right-section">

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="mb-3">
                <label>Full Name</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) =>
                    setFullName(e.target.value)
                  }
                  required
                />
              </div>
            )}

            <div className="mb-3">
              <label>Email Address</label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>

            <div className="mb-3">
              <label>Password</label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />
            </div>

            <button
              className="btn btn-success w-100"
              type="submit"
            >
              {isLogin ? "Login" : "Register"}
            </button>

          </form>

          <div className="auth-footer">
            {isLogin ? (
              <>
                Don't have an account?{" "}
                <Link to="/register">
                  Register
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link to="/login">
                  Login
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default AuthForm;