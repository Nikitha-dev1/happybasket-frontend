// import { useContext } from "react";
// import { Link,useNavigate } from "react-router-dom";
// import { CartContext } from "../context/CartContext";
// import cartImage from "../assets/cart-image.jpg";

// function Cart(){
//     const navigate = useNavigate();
//     const handleLogout = () => {
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//         navigate("/login");
//     };
//     const {cartItems,increaseQuantity,decreaseQuantity,removeItem,}=useContext(CartContext);
//     const totalAmount=cartItems.reduce(
//         (sum,item)=>sum+item.price * item.quantity,0
//     );

//     return(
        
//         <div className="container mt-3">
//             <h2 className="fw-bold mb-4">My Cart </h2>

//             {cartItems.length===0 ? (
//         <div className="d-flex justify-content-center p-3 ">
//             <div className="card border-danger shadow-sm text-center p-5"
//                 style={{width:"400px",
//                      borderRadius:"15px"
//                 }} >
//                 <img src={cartImage} alt="Empty Cart"
//                 className="mx-auto"
//                 style={{width:"150px",
//                     height:"150px",
//                     objectFit:"contain"
//                 }}/>
//               <h3 className="mt-3 fw-bold">Your Cart Is Empty </h3>
//                   <p className="text-muted mb-0"> Start adding products to your basket</p>
//                 </div>
//         </div>
//             ) : (
//                 <>
//                 {cartItems.map((item) => (

//   <div
//   key={item.id}
//   className="card mb-3 shadow-sm border-0"
// >
//   <div className="card-body">

//     <div className="d-flex justify-content-between align-items-center">

//       <div>
//         <h5 className="fw-bold">
//           {item.name}
//         </h5>

//         <p className="text-muted mb-0">
//           ₹{item.price}
//         </p>
//       </div>

//       <div className="d-flex align-items-center gap-2">

//         <button
//           className="btn btn-outline-danger btn-sm"
//           onClick={() => decreaseQuantity(item.id)}
//         >
//           -
//         </button>

//         <span className="fw-bold">
//           {item.quantity}
//         </span>

//         <button
//           className="btn btn-outline-success btn-sm"
//           onClick={() => increaseQuantity(item.id)}
//         >
//           +
//         </button>

//       </div>

//       <div>
//         <h6 className="text-success fw-bold">
//           ₹{item.price * item.quantity}
//         </h6>

//         <button
//           className="btn btn-sm btn-danger"
//           onClick={() => removeItem(item.id)}
//         >
//           Remove
//         </button>
//       </div>

//     </div>

//   </div>
// </div>

      

      
// ))}
               

//                 <div className="card shadow border-0 mt-4">
//   <div className="card-body">

//     <div className="d-flex justify-content-between align-items-center mb-4">
//       <h4 className="fw-bold">
//         Grand Total
//       </h4>

//       <h4 className="fw-bold text-success">
//         ₹{totalAmount}
//       </h4>
//     </div>

//     <div className="d-flex gap-3 flex-wrap">

//       <Link
//         to="/products"
//         className="btn btn-primary px-2 py-2"
//       >
//         Continue Shopping
//       </Link>

//       <Link
//         to="/checkout"
//         className="btn btn-success"
//       >
//         Proceed To Checkout
//       </Link>

//       <button
//         className="btn btn-danger"
//         onClick={handleLogout}
//       >
//         Logout
//       </button>

//     </div>
//   </div>
// </div>
//              </>
//     )}
//     </div>
// )
// }

// export default Cart;




import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import cartImage from "../assets/cart-image.jpg";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeItem,clearCart
  } = useContext(CartContext);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("email");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
   <div
  style={{
    backgroundColor: "#edf8ef",
    minHeight: "100vh",
    width: "100%",
    paddingTop: "20px",
    paddingBottom: "20px"
  }}
>
  <div
    className="container p-4"
    style={{
      maxWidth: "1100px",
      borderRadius: "15px"
    }}
    >
      <h2 className="fw-bold text-center mb-4"
      style={{color:"#198754",
        fontSize:"2.3rem",
      }}>My Cart</h2>

      {cartItems.length === 0 ? (
        <div className="d-flex justify-content-center">
          <div
            className="card shadow border-success text-center p-4"
            style={{ width: "400px", borderRadius: "15px" }}
          >
            <img
    src={cartImage}
    alt="Empty Cart"
     className="img-fluid mx-auto d-block mb-3"
      style={{
       width: "180px",
         height: "180px",}}/>

            <h3 className="fw-bold mt-3">
              Your Cart Is Empty
            </h3>

            <p className="text-success ">
              Start adding products to your basket
            </p>

            <Link
              to="/products"
              className="btn btn-success px-1 py-2 "
              style={{borderRadius:"10px",fontSize:"1.2rem",padding:"10px 20px"}}
            >
              Shop Now
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Header Row */}
          <div className="card border-success bg-light mb-2">
            <div className="card-body py-2">
              <div className="row fw-bold text-secondary align-items-center">
                <div className="col-4">Product</div>
                <div className="col-2 text-center">Price</div>
                <div className="col-3 text-center">Quantity</div>
                <div className="col-2 text-center">Total</div>
                <div className="col-1 text-center">Remove</div>
              </div>
            </div>
          </div>

          {/* Cart Items */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card mb-2 shadow-sm border-success"
              style={{borderwidth:'2px',
                borderRadius:'12px'}}
            >
              <div className="card-body py-2">
                <div className="row align-items-center">

                  <div className="col-4">
                    <h6 className="fw-bold mb-0">
                      {item.name}
                    </h6>
                  </div>

                  <div className="col-2 text-center">
                    <span className="text-muted fw-semibold">
                      ₹{item.price}
                    </span>
                  </div>

                  <div className="col-3 text-center">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>

                    <span className="mx-3 fw-bold">
                      {item.quantity}
                    </span>

                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>

                  <div className="col-2 text-center">
                    <span className="fw-bold text-success">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>

                  <div className="col-1 text-center">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeItem(item.id)}
                    >
                      ×
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}

        
          <div className="card shadow border-succsess mt-3"
          style={{borderwidth:'2px',
            borderRadius:'12px'
          }}>
            <div className="card-body"
            style={{padding:'20px',border:'1px solid #198754',borderRadius:'10px'}}>

              <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-sucsess"
              >
                <h4 className="fw-bold mb-0">
                  Grand Total
                </h4>

                <h3 className="fw-bold text-success mb-0">
                  ₹{totalAmount}
                </h3>
              </div>

              <div className="d-flex justify-content-end gap-2">

                <Link
                  to="/products"
                  className="btn btn-primary px-2 py-2"
                >
                  Continue Shopping
                </Link>

                <Link
                  to="/checkout"
                  className="btn btn-success px-2 py-2"
                >
                  Proceed To Checkout
                </Link>

                <button
                  className="btn btn-danger px-2 py-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
                <button
                 className="btn btn-warning text-white px-2 py-2"
                  onClick={clearCart}
                    >
                   Clear Cart
                  </button>

              </div>

            </div>
          </div>
        </>
      )}
    </div>
    </div>
  );
}

export default Cart;