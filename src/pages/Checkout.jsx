// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";

// function Checkout() {
//   const { cartItems } = useContext(CartContext);
//   const navigate = useNavigate();

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const handlePlaceOrder = () => {
//     alert("🎉 Order Placed Successfully!");
//     navigate("/products");
//   };

//   return (
//     <div className="container py-5">
//       <h2 className="fw-bold text-center mb-4">
//         Checkout
//       </h2>

//       <div className="row">
//         {/* Delivery Address */}
//         <div className="col-md-7">
//           <div className="card shadow border-0">
//             <div className="card-body">
//               <h4 className="mb-3 text-primary">
//                 Delivery Details
//               </h4>

//               <input
//                 type="text"
//                 className="form-control mb-3"
//                 placeholder="Full Name"
//               />

//               <input
//                 type="email"
//                 className="form-control mb-3"
//                 placeholder="Email"
//               />

//               <input
//                 type="text"
//                 className="form-control mb-3"
//                 placeholder="Phone Number"
//               />

//               <textarea
//                 className="form-control"
//                 rows="4"
//                 placeholder="Enter Delivery Address"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="col-md-5">
//           <div className="card shadow border-0">
//             <div className="card-body">
//               <h4 className="text-success mb-3">
//                 Order Summary
//               </h4>

//               {cartItems.map((item) => (
//                 <div
//                   key={item.id}
//                   className="d-flex justify-content-between mb-2"
//                 >
//                   <span>
//                     {item.name} x {item.quantity}
//                   </span>

//                   <span>
//                     ₹{item.price * item.quantity}
//                   </span>
//                 </div>
//               ))}

//               <hr />

//               <div className="d-flex justify-content-between">
//                 <h5>Total:</h5>
//                 <h5 className="text-success">
//                   ₹{totalAmount}
//                 </h5>
//               </div>

//               <button
//                 className="btn btn-success w-100 mt-3"
//                 onClick={handlePlaceOrder}
//               >
//                 Place Order
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Checkout;





// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";

// function Checkout() {
//   const { cartItems } = useContext(CartContext);
//   const navigate = useNavigate();

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const handlePlaceOrder = () => {
//     navigate("/order-success");
//   };

//   return (
//     <div
//       className="container py-4"
//       style={{
//         maxWidth: "1050px",
//         //  height: "100%"
//       }}
//     >
//       <h1
//         className="fw-bold text-center mb-5 text-success"
//       >
//         🛒 Checkout
//       </h1>

//       <div className="row g-3">

//         {/* Delivery Details */}
//         <div className="col-md-7">
//           <div
//             className="card shadow border-success"
//             style={{
//               borderWidth: "2px",
//               borderRadius: "15px",
//             }}
//           >
//             <div className="card-body p-3">

//               <h3 className="text-success fw-bold mb-3">
//                 🚚 Delivery Details
//               </h3>

//               <input
//                 type="text"
//                 className="form-control mb-2"
//                 placeholder="Full Name"
//                 style={{ borderRadius: "10px" }}
//               />

//               <input
//                 type="email"
//                 className="form-control mb-3"
//                 placeholder="Email Address"
//                 style={{ borderRadius: "10px" }}
//               />

//               <input
//                 type="text"
//                 className="form-control mb-3"
//                 placeholder="Phone Number"
//                 style={{ borderRadius: "10px" }}
//               />

//               <textarea
//                 className="form-control"
//                 rows="4"
//                 placeholder="Enter Complete Delivery Address"
//                 style={{ borderRadius: "10px" }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="col-md-5">
//           <div
//             className="card shadow border-success"
//             style={{
//               borderWidth: "2px",
//               borderRadius: "15px",
//               height: "100%",
//             }}
//           >
//             <div className="card-body p-3">

//               <h3 className="fw-bold text-success mb-3">
//                 🧾 Order Summary
//               </h3>

//               <div
//                 className="p-3 mb-3"
//                 style={{
//                   backgroundColor: "#f0fff4",
//                   borderRadius: "10px",
//                 }}
//               >
//                 {cartItems.map((item) => (
//                   <div
//                     key={item.id}
//                     className="d-flex justify-content-between mb-3"
//                   >
//                     <span>
//                       {item.name} × {item.quantity}
//                     </span>

//                     <span className="fw-semibold">
//                       ₹{item.price * item.quantity}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               <hr />

//               <div className="d-flex justify-content-between mb-2">
//                 <span>Subtotal</span>
//                 <span>₹{totalAmount}</span>
//               </div>

//               <div className="d-flex justify-content-between mb-2">
//                 <span>Delivery Charges</span>
//                 <span className="text-success">
//                   FREE
//                 </span>
//               </div>

//               <div className="d-flex justify-content-between mb-3">
//                 <span>Discount</span>
//                 <span className="text-success">
//                   ₹0
//                 </span>
//               </div>

//               <hr />

//               <div className="d-flex justify-content-between align-items-center">
//                 <h4 className="fw-bold">
//                   Total
//                 </h4>

//                 <h3 className="fw-bold text-success">
//                   ₹{totalAmount}
//                 </h3>
//               </div>

//               <div className="text-center mt-3">
//                 <span className="badge bg-success p-2 mb-2">
//                   ✅ Free Home Delivery
//                 </span>
//               </div>

//               <button
//                 className="btn btn-success w-100 mt-3 py-2 fw-bold"
//                 style={{
//                   borderRadius: "12px",
//                   fontSize: "16px",
//                 }}
//                 onClick={handlePlaceOrder}
//               >
//                 🛍️ Place Order
//               </button>

//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Checkout;



// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";

// function Checkout() {
//   const { cartItems } = useContext(CartContext);
//   const navigate = useNavigate();

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const handlePlaceOrder = () => {
//     navigate("/order-success");
//   };

//   return (
//     <div
//     style={{backgroundColor: "#edf8ef",
// minHeight: "100vh",

// width: "100%",

// paddingTop: "10px",

// paddingBottom: "20px"}}>
//     <div
//       className="container py-3"
//       style={{
//         maxWidth: "1050px",
//         // backgroundColor: "#f0fff4",
//         // width: "100%",
//         // minHeight: "100vh",
//         // paddingTop: "20px",
//         // paddingBottom: "20px",
//         // borderRadius: "15px",
//       }}
//     >
//       <h1 className="fw-bold text-center mb-3 text-success">
//         🛒 Checkout
//       </h1>

//       <div className="row g-3">
//         {/* Delivery Details */}
//         <div className="col-md-7">
//           <div
//             className="card shadow-sm border-success"
//             style={{
//               borderWidth: "2px",
//               borderRadius: "15px",
//             }}
//           >
//             <div className="card-body p-3">
//               <h4 className="text-success fw-bold mb-3">
//                 🚚 Delivery Details
//               </h4>

//               <input
//                 type="text"
//                 className="form-control mb-2"
//                 placeholder="Full Name"
//                 style={{
//                   borderRadius: "10px",
//                   padding: "10px",
//                 }}
//               />

//               <input
//                 type="email"
//                 className="form-control mb-2"
//                 placeholder="Email Address"
//                 style={{
//                   borderRadius: "10px",
//                   padding: "10px",
//                 }}
//               />

//               <input
//                 type="text"
//                 className="form-control mb-2"
//                 placeholder="Phone Number"
//                 style={{
//                   borderRadius: "10px",
//                   padding: "10px",
//                 }}
//               />

//               <textarea
//                 className="form-control"
//                 rows="2"
//                 placeholder="Enter Complete Delivery Address"
//                 style={{
//                   borderRadius: "10px",
//                 }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Order Summary */}
//         <div className="col-md-5">
//           <div
//             className="card shadow-sm border-success"
//             style={{
//               borderWidth: "2px",
//               borderRadius: "15px",
//               height: "100%",
//             }}
//           >
//             <div className="card-body p-3">
//               <h4 className="fw-bold text-success mb-3">
//                 🧾 Order Summary
//               </h4>

//               <div
//                 className="p-2 mb-2"
//                 style={{
//                   backgroundColor: "#e8f5e9",
//                   borderRadius: "10px",
//                 }}
//               >
//                 {cartItems.map((item) => (
//                   <div
//                     key={item.id}
//                     className="d-flex justify-content-between mb-2"
//                   >
//                     <span>
//                       {item.name} × {item.quantity}
//                     </span>

//                     <span className="fw-semibold">
//                       ₹{item.price * item.quantity}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               <hr className="my-2" />

//               <div className="d-flex justify-content-between mb-1">
//                 <span>Subtotal</span>
//                 <span>₹{totalAmount}</span>
//               </div>

//               <div className="d-flex justify-content-between mb-1">
//                 <span>Delivery</span>
//                 <span className="text-success fw-bold">
//                   FREE
//                 </span>
//               </div>

//               <div className="d-flex justify-content-between mb-2">
//                 <span>Discount</span>
//                 <span className="text-success">
//                   ₹0
//                 </span>
//               </div>

//               <hr className="my-2" />

//               <div className="d-flex justify-content-between align-items-center">
//                 <h5 className="fw-bold mb-0">
//                   Total
//                 </h5>

//                 <h4 className="fw-bold text-success mb-0">
//                   ₹{totalAmount}
//                 </h4>
//               </div>

//               <div className="text-center mt-2">
//                 <span className="badge bg-success p-2">
//                   ✅ Free Home Delivery
//                 </span>
//               </div>

//               <button
//                 className="btn btn-success w-100 mt-3 py-2 fw-bold"
//                 style={{
//                   borderRadius: "12px",
//                   fontSize: "16px",
//                 }}
//                 onClick={handlePlaceOrder}
//               >
//                 🛍️ Place Order
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
// }

// export default Checkout;




// import { useContext, useState } from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";
// // import orderplaced from "../public/orderplaced.mp3"; 

// function Checkout() {
//   const { cartItems } = useContext(CartContext);
//   const navigate = useNavigate();

//   const [showSuccess, setShowSuccess] = useState(false);

//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const handlePlaceOrder = () => {
//     setShowSuccess(true);

//     const audio = new Audio("/orderplaced.mp3.mp3");
//     audio.play().catch(() => {});

//     setTimeout(() => {
//       // setShowSuccess(false);
//       navigate("/products");
//     }, 4000);
//   };

//   return (
//     <div
//       style={{
//         backgroundColor: "#edf8ef",
//         minHeight: "100vh",
//         width: "100%",
//         paddingTop: "10px",
//         paddingBottom: "20px",
//       }}
//     >
//       <div
//         className="container py-3"
//         style={{
//           maxWidth: "1050px",
//         }}
//       >
//         <h1 className="fw-bold text-center mb-3 text-success">
//           🛒 Checkout
//         </h1>

//         <div className="row g-3">

//           {/* Delivery Details */}
//           <div className="col-md-7">
//             <div
//               className="card shadow-sm border-success"
//               style={{
//                 borderWidth: "2px",
//                 borderRadius: "15px",
//               }}
//             >
//               <div className="card-body p-3">

//                 <h4 className="text-success fw-bold mb-3">
//                   🚚 Delivery Details
//                 </h4>

//                 <input
//                   type="text"
//                   required
//                   className="form-control mb-2"
//                   placeholder="Full Name"
//                   style={{
//                     borderRadius: "10px",
//                     padding: "10px",
//                   }}
//                 />

//                 <input
//                   type="email"
//                   required
//                   className="form-control mb-2"
//                   placeholder="Email Address"
//                   style={{
//                     borderRadius: "10px",
//                     padding: "10px",
//                   }}
//                 />

//                 <input
//                 required
//                   type="tel"
//                   className="form-control mb-2"
//                   placeholder="Phone Number"
//                   style={{
//                     borderRadius: "10px",
//                     padding: "10px",
//                   }}
//                 />

//                 <textarea
//                 required
//                   className="form-control"
//                   rows="2"
//                   placeholder="Enter Complete Delivery Address"
//                   style={{
//                     borderRadius: "10px",
//                   }}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Order Summary */}
//           <div className="col-md-5">
//             <div
//               className="card shadow-sm border-success"
//               style={{
//                 borderWidth: "2px",
//                 borderRadius: "15px",
//                 height: "100%",
//               }}
//             >
//               <div className="card-body p-3">

//                 <h4 className="fw-bold text-success mb-3">
//                   🧾 Order Summary
//                 </h4>

//                 <div
//                   className="p-2 mb-2"
//                   style={{
//                     backgroundColor: "#e8f5e9",
//                     borderRadius: "10px",
//                   }}
//                 >
//                   {cartItems.map((item) => (
//                     <div
//                       key={item.id}
//                       className="d-flex justify-content-between mb-2"
//                     >
//                       <span>
//                         {item.name} × {item.quantity}
//                       </span>

//                       <span className="fw-semibold">
//                         ₹{item.price * item.quantity}
//                       </span>
//                     </div>
//                   ))}
//                 </div>

//                 <hr className="my-2" />

//                 <div className="d-flex justify-content-between mb-1">
//                   <span>Subtotal</span>
//                   <span>₹{totalAmount}</span>
//                 </div>

//                 <div className="d-flex justify-content-between mb-1">
//                   <span>Delivery</span>
//                   <span className="text-success fw-bold">
//                     FREE
//                   </span>
//                 </div>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Discount</span>
//                   <span className="text-success">
//                     ₹0
//                   </span>
//                 </div>

//                 <hr className="my-2" />

//                 <div className="d-flex justify-content-between align-items-center">
//                   <h5 className="fw-bold mb-0">
//                     Total
//                   </h5>

//                   <h4 className="fw-bold text-success mb-0">
//                     ₹{totalAmount}
//                   </h4>
//                 </div>

//                 <div className="text-center mt-2">
//                   <span className="badge bg-success p-2">
//                     ✅ Free Home Delivery
//                   </span>
//                 </div>
                
//                 <div className="text-center mt-3">
//                 <button
//                   className="btn btn-success w-90 mt-4 py-2 fw-bold"
//                   style={{
//                     borderRadius: "8px",
//                     fontSize: "22px",

//                   }}
//                   onClick={handlePlaceOrder}
//                 >
//                   🛍️ Place Order
//                 </button>
//                  </div>
//               </div>
//             </div>
//           </div>

//         </div>

//         {/* Success Popup */}
//         {showSuccess && (
//           <div
//             style={{
//               position: "fixed",
//               top: 0,
//               left: 0,
//               width: "100%",
//               height: "100%",
//               backgroundColor: "rgba(237,248,239,0.85)",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               zIndex: 9999,
//             }}
//           >
//             <div
//               className="card shadow-lg"
//               style={{
//                 width: "420px",
//                 borderRadius: "20px",
//                 border: "2px solid #198754",
//               }}
//             >
//               <div className="card-body text-center p-4">

//                 <div style={{ fontSize: "70px" }}>
//                   ✅
//                 </div>

//                 <h2 className="text-success fw-bold">
//                   Order Placed! Your order will be delivered shortly
//                 </h2>

//                 <p className="text-muted mb-3">
//                   Thank you for shopping with HappyBasket.
//                 </p>

//                 {/* <span className="badge bg-success p-2 mb-3">
//                   🚚 Free Home Delivery
//                 </span> */}

//                 {/* <div className="d-flex justify-content-center gap-2">

//                   <button
//                     className="btn btn-success"
//                     onClick={() => navigate("/products")}
//                   >
//                     Continue Shopping
//                   </button>

//                   <button
//                     className="btn btn-outline-secondary"
//                     onClick={() => setShowSuccess(false)}
//                   >
//                     Close
//                   </button>

//                 </div> */}

//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default Checkout;

import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import {createOrder} from "../services/orderService";


function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    if (!fullName.trim()) {
      alert("Please enter Full Name");
      return;
    }

    if (!email.trim()) {
      alert("Please enter Email Address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid Email Address");
      return;
    }

    if (!phone.trim()) {
      alert("Please enter Phone Number");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Phone Number must be exactly 10 digits");
      return;
    }

    if (!address.trim()) {
      alert("Please enter Delivery Address");
      return;
    }
     
    try{
      const orderData={
        items:cartItems.map((item)=>({
          productId:item.id,
          // name:item.name,
         quantity:item.quantity,
        //  price:item.price
        })),
      };
      await createOrder(orderData);
    
    setShowSuccess(true);

    const audio = new Audio("/orderplaced.mp3.mp3");
    audio.play().catch(() => {});

    setTimeout(() => {
      clearCart();
      navigate("/products");
    }, 4000);
  } catch (error) {
    console.error("Error placing order:", error);
    console.log("Error details:", error.response ? error.response.data : error.message);
    alert(error.response?.data?.message || "Failed to place order. Please try again.");
  }};


  return (
    <div
      style={{
        backgroundColor: "#edf8ef",
        minHeight: "100vh",
        width: "100%",
        paddingTop: "10px",
        paddingBottom: "20px",
      }}
    >
      <div
        className="container py-3"
        style={{
          maxWidth: "1050px",
        }}
      >
        <h1 className="fw-bold text-center mb-3 text-success">
          🛒 Checkout
        </h1>

        <div className="row g-3">

          {/* Delivery Details */}
          <div className="col-md-7">
            <div
              className="card shadow-sm border-success"
              style={{
                borderWidth: "2px",
                borderRadius: "15px",
              }}
            >
              <div className="card-body p-3">

                <h4 className="text-success fw-bold mb-3">
                  🚚 Delivery Details
                </h4>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="form-control mb-2"
                  placeholder="Full Name"
                  style={{
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control mb-2"
                  placeholder="Email Address"
                  style={{
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                />

                <input
                  type="tel"
                  value={phone}
                  maxLength={10}
                  onChange={(e) =>
                    setPhone(
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                  className="form-control mb-2"
                  placeholder="Phone Number"
                  style={{
                    borderRadius: "10px",
                    padding: "10px",
                  }}
                />

                <textarea
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  className="form-control"
                  rows="2"
                  placeholder="Enter Complete Delivery Address"
                  style={{
                    borderRadius: "10px",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-md-5">
            <div
              className="card shadow-sm border-success"
              style={{
                borderWidth: "2px",
                borderRadius: "15px",
                height: "100%",
              }}
            >
              <div className="card-body p-3">

                <h4 className="fw-bold text-success mb-3">
                  🧾 Order Summary
                </h4>

                <div
                  className="p-2 mb-2"
                  style={{
                    backgroundColor: "#e8f5e9",
                    borderRadius: "10px",
                  }}
                >
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between mb-2"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      <span className="fw-semibold">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <hr className="my-2" />

                <div className="d-flex justify-content-between mb-1">
                  <span>Subtotal</span>
                  <span>₹{totalAmount}</span>
                </div>

                <div className="d-flex justify-content-between mb-1">
                  <span>Delivery</span>
                  <span className="text-success fw-bold">
                    FREE
                  </span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Discount</span>
                  <span className="text-success">
                    ₹0
                  </span>
                </div>

                <hr className="my-2" />

                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="fw-bold mb-0">
                    Total
                  </h5>

                  <h4 className="fw-bold text-success mb-0">
                    ₹{totalAmount}
                  </h4>
                </div>

                <div className="text-center mt-2">
                  <span className="badge bg-success p-2">
                    ✅ Free Home Delivery
                  </span>
                </div>

                <div className="text-center mt-3">
                  <button
                    className="btn btn-success mt-4 py-2 fw-bold"
                    style={{
                      borderRadius: "8px",
                      fontSize: "22px",
                      width: "280px",
                    }}
                    disabled={
                      !fullName ||
                      !email ||
                      !phone ||
                      !address
                    }
                    onClick={handlePlaceOrder}
                  >
                    🛍️ Place Order
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Success Popup */}
        {showSuccess && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(237,248,239,0.85)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
          >
            <div
              className="card shadow-lg"
              style={{
                width: "420px",
                borderRadius: "20px",
                border: "2px solid #198754",
              }}
            >
              <div className="card-body text-center p-4">

                <div style={{ fontSize: "70px" }}>
                  ✅
                </div>

                <h2 className="text-success fw-bold">
                  Order Placed Successfully!
                </h2>

                <p className="text-muted mb-3">
                  Your order will be delivered shortly.
                </p>

                <p className="text-muted">
                  Thank you for shopping with
                  HappyBasket.
                </p>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );}


export default Checkout;
