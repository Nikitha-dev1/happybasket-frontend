// import { useLocation, Link } from "react-router-dom";
// import "./AuthForm.css";
// import {ToastContainer, toast} from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";


// function AuthForm() {
//   const location = useLocation();
//   const isLogin = location.pathname === "/login";
 
//   return (
//     <div className="auth-container">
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
//           <form>

//             <div className="mb-3">
//               <label>Email Address</label>
//               <input
//                 type="email"
//                 className="form-control"
//                 placeholder="Enter your email"
//               />
//             </div>

//             <div className="mb-3">
//               <label>Password</label>
//               <input
//                 type="password"
//                 className="form-control"
//                 placeholder="Enter your password"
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
import "./AuthForm.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function AuthForm() {
  const location = useLocation();
  const isLogin = location.pathname === "/login";
  const navigate=useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      toast.success("Logged in successfully ✅");
      setTimeout(() => {
        navigate("/products");
      }, 1500);
    } else {
      toast.success("Registered successfully ✅");
    }
  };

  return (
    <div className="auth-container">
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

      <div className="auth-card">

        <div className="left-section">
          <h1>
            {isLogin ? "Welcome Back 👋" : "Create Account ✨"}
          </h1>

          <p>
            {isLogin
              ? "Login to continue shopping with HappyBasket."
              : "Join HappyBasket and enjoy fast grocery delivery."}
          </p>
        </div>

        <div className="right-section">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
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
                <Link to="/register">Register</Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link to="/login">Login</Link>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default AuthForm;