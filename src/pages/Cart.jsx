import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import cartImage from "../assets/cart-image.jpg";

function Cart(){
    const {cartItems,increaseQuantity,decreaseQuantity,removeItem,}=useContext(CartContext);
    const totalAmount=cartItems.reduce(
        (sum,item)=>sum+item.price * item.quantity,0
    );

    return(
        
        <div className="container mt-3">
            <h2 className="fw-bold mb-4">My Cart </h2>

            {cartItems.length===0 ? (
        <div className="d-flex justify-content-center p-3 ">
            <div className="card border-danger shadow-sm text-center p-5"
                style={{width:"400px",
                     borderRadius:"15px"
                }} >
                <img src={cartImage} alt="Empty Cart"
                className="mx-auto"
                style={{width:"150px",
                    height:"150px",
                    objectFit:"contain"
                }}/>
              <h3 className="mt-3 fw-bold">Your Cart Is Empty </h3>
                  <p className="text-muted mb-0"> Start adding products to your basket</p>
                </div>
        </div>
            ) : (
                <>
                {cartItems.map((item) => (
  <div
    className="card mb-2 shadow-sm"
    key={item.id}
  >
    <div className="card-body">

      <div className="row align-items-center">

        {/* Product Name */}

        <div className="col-md-5">
          <h6 className="fw-bold mb-0">
            {item.name}
          </h6>
        </div>

        {/* Quantity */}

        <div className="col-md-4">

          <button className="btn btn-outline-success btn-sm"
          onClick={()=>decreaseQuantity(item.id)}>
            -
          </button>

          <span className="mx-3 fw-bold">
            {item.quantity}
          </span>

          <button className="btn btn-outline-success btn-sm"
           onClick={()=>increaseQuantity(item.id)}>
            +
          </button>

          <button className="btn btn-danger btn-sm ms-3"
           onClick={()=>removeItem(item.id)}>
            Remove
          </button>

        </div>

        {/* Price */}

        <div className="col-md-3 text-end">

          <h6 className="text-success fw-bold mb-0">
            ₹{item.price * item.quantity}
          </h6>

        </div>

      </div>

    </div>
  </div>
))}
                <div className="card border-success p-3 mt-3">
                    <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Grand Total: ₹{totalAmount}</h4>
                 </div>
                </div>
             </>
    )}
    </div>
)
}

export default Cart;