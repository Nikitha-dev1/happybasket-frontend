// import {useNavigate} from 'react-router-dom';
// import {CartContext} from '../context/CartContext';
// import {useContext} from 'react';

// function Profile(){
//     const navigate = useNavigate();
//     const {cartItems} = useContext(CartContext);

//     const userName=localStorage.getItem('userName');
//     const email=localStorage.getItem('email');
//     const cartCount=cartItems.length;

//     const handleLogout=()=>{
//         localStorage.clear('token');
//         localStorage.clear('userName');
//         localStorage.clear('email');
//         navigate('/login');
//     }

//     return(
//         <div className="container mt-5">
//             <div className="card shadow-sm p-4 mx-auto"
//             style={{maxWidth:'700px',borderRaduius:'15px'}}>
//                 <h2 className="mb-4">👤 My Profile</h2>
//                 <p><strong>Username:</strong> {userName}</p>
//                 <p><strong>Email:</strong> {email}</p>
//                 <p><strong>Cart Items:</strong> {cartCount}</p>

//                 <div className="mt-3">
//                 <button className="btn btn-success me-3" 
//                 onClick={()=>navigate('/orders')}>My Orders</button>
//                     <button className="btn btn-danger" 
//                     onClick={handleLogout}>Logout</button>
//                 </div>
//             </div>
//             </div>
//     );
// }

// export default Profile;




// import { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { CartContext } from "../context/CartContext";

// function Profile() {
//   const navigate = useNavigate();
//   const { cartItems } = useContext(CartContext);

//   const [showOrders, setShowOrders] = useState(false);

//   const userName = localStorage.getItem("userName");
//   const email = localStorage.getItem("email");

//   const cartCount = cartItems.length;
//   const orderCount = 0;

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="container mt-4">

//       <h2 className="fw-bold">
//         Welcome back, {userName}! 👋
//       </h2>

//       {/* <p className="text-muted mb-4">
//         Manage your account and track your orders
//       </p> */}

//       <div className="row g-3">

//         {/* My Account */}

//         <div className="col-md-5">

//           <div className="card shadow-sm h-100">

//             <div className="card-body"
//             style={{ minHeight: "280px" }}>

//               <h4 className="mb-4">
//                 My Account
//               </h4>

//               <h5 className="mb-1">
//                 👤 {userName}
//               </h5>

//               <p className="text-muted">
//                 📧 {email}
//               </p>

//              <div className="d-flex justify-content-center gap-2 mt-3">

//   <button
//     className="btn btn-success px-4 py-2"
//     onClick={() => navigate("/products")}
//   >
//     Products
//   </button>

//   <button
//     className="btn btn-primary px-4 py-2"
//     onClick={() => navigate("/cart")}
//   >
//     Cart
//   </button>

// </div>

//                 <div className=" text-center mt-3">
//               <button
//                 className="btn btn-danger  px-4 py-2"
//                 onClick={handleLogout}
//               >
//                 Logout
//               </button>
//                  </div>
//             </div>

//           </div>

//         </div>

//         {/* Overview */}

//         <div className="col-md-7">

//           <div className="card shadow-sm h-100">

//             <div className="card-body"
//             style={{ minHeight: "280px" }}>

//               <h4 className="mb-4">
//                 Quick Overview
//               </h4>

//               <div className="d-flex justify-content-between border-bottom pb-3">
//                 <span>🛒 Cart Items</span>
//                 <strong>{cartCount}</strong>
//               </div>

//               <div className="d-flex justify-content-between mt-3">
//                 <span>📦 Orders</span>
//                 <strong>{orderCount}</strong>
//               </div>

//               <button
//                 className="btn btn-success mt-4 px-4"
//                 onClick={() => setShowOrders(!showOrders)}
//               >
//                 {showOrders ? "Hide Orders" : "View Orders"}
//               </button>

//             </div>

//           </div>

//         </div>

//       </div>

//       {showOrders && (

//         <div className="card shadow-sm mt-4">

//           <div className="card-body">

//             <h4 className="mb-3">
//               Order History
//             </h4>

//             <table className="table">

//               <thead>

//                 <tr>
//                   <th>Order ID</th>
//                   <th>Date</th>
//                   <th>Amount</th>
//                   <th>Status</th>
//                 </tr>

//               </thead>

//               <tbody>

//                 <tr>
//                   <td
//                     colSpan="4"
//                     className="text-center text-muted py-4"
//                   >
//                     No orders placed yet.
//                   </td>
//                 </tr>

//               </tbody>

//             </table>

//           </div>

//         </div>

//       )}

//     </div>
//   );
// }

// export default Profile;




import { useState, useContext,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import profilepage from "../assets/profilepage.jpg";
import {getMyOrders} from "../services/orderService";


function Profile() {
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);

  const [showOrders, setShowOrders] = useState(false);

  const userName = localStorage.getItem("userName");
  const email = localStorage.getItem("email");

  const cartCount = cartItems.length;
  const [orders,setOrders]=useState([]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  useEffect(()=>{
    loadOrders();
  },[]);

  const loadOrders=async()=>{
    try{
      const response=await getMyOrders();
      setOrders(response.data);
    }
    catch(error){
      console.error("Error fetching orders:",error);
    }
  };
  return (

    <div style={{ minHeight: "100vh",backgroundColor:"#edf8ef",
      width:"100%",paddingTop:"10px",paddingBottom:"20px"
     }}>
    <div className="container">

      <h1 className="fw-bold">
        Welcome back, {userName}! 👋
      </h1>

      <p className="text-muted mb-4">
        Manage your account and track your orders
      </p>

      <div className="row g-4">

        {/* Account Card */}

        <div className="col-md-3">

          <div className="card shadow-sm h-100 border-success">

            <div className="card-body text-center">

              <FaUserCircle
                size={90}
                color="#198754"
                className="mb-3"
              />

              <h4>{userName}</h4>

              <p className="text-muted">
                {email}
              </p>

              <button
                className="btn btn-danger btn-sm px-4 mt-3"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>

          </div>

        </div>

        {/* Overview Card */}

        <div className="col-md-4 ">

          <div className="card shadow-sm h-100 border-success">

            <div className="card-body">

              <h4 className="mb-4">
                Quick Overview
              </h4>

              <div className=" d-flex justify-content-between align-items-center border-bottom pb-3">
                <span>🛒 Cart Items</span>
                <strong>{cartCount}</strong>
              </div>

              <div className="d-flex justify-content-between align-items-center py-3">
                <span>📦 Orders</span>
                <strong>{orders.length}</strong>
              </div>

              <div className="d-flex justify-content-center gap-2 mt-4">

                <button
                  className="btn btn-success btn-sm px-3 mt-3 py-0"
                  style={{ padding: "1px" }}
                  onClick={() => navigate("/products")}
                >
                  Products
                </button>

                <button
                  className="btn btn-primary btn-sm px-4 mt-3"
                  onClick={() => navigate("/cart")}
                >
                  Cart
                </button>

                <button
                  className="btn btn-warning btn-sm text-white px-4 mt-3"
                  onClick={() => setShowOrders(!showOrders)}
                >
                  Orders
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Image Card */}

        <div className="col-md-5">

          <div className="col-md-5 d-flex align-items-center justify-content-center ps-5"
          style={{ marginLeft: "100px" }}>
           <img src={profilepage} 
           alt="Profile" 
        //    className="img-fluid h-100 w-100"
           style={{
            maxHeight: "900px",
            width: "280%",
            height: "auto",
             }} />
            

          </div>

        </div>

      </div>

      {showOrders && (

        <div className="card shadow-sm mt-4 border-success">

          <div className="card-body ">

            <h4 className="mb-3">
              Order History
            </h4>

            <table className="table table-hover">

              <thead className="table-light">

                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>
  {orders.length === 0 ? (
    <tr>
      <td
        colSpan="4"
        className="text-center text-muted py-4"
      >
        No orders placed yet.
      </td>
    </tr>
  ) : (
    orders.map((order) => (
      <tr key={order.orderId}>
        <td>{order.orderId}</td>
        <td>
          {new Date(order.orderDate)
            .toLocaleDateString()}
        </td>
        <td>₹{order.totalAmount}</td>
        <td>
          <span className="badge bg-warning">
            {order.status}
          </span>
        </td>
      </tr>
    ))
  )}
</tbody>

            </table>

          </div>

        </div>

      )}

    </div>
    </div>
  );
}

export default Profile;