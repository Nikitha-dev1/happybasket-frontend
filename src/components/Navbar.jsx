import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import {useContext} from 'react';
import { CartContext } from "../context/CartContext";
import {useNavigate} from "react-router-dom";

function Navbar({searchTerm,setSearchTerm}) {

  const {cartItems}=useContext(CartContext);
  const navigate =useNavigate();

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-1.5">

      <h3
        className="fw-bold text-success m-0"
        // style={{ cursor: "none" }}
      >
        HappyBasket 🛒
      </h3>

      <div className="ms-auto d-flex align-items-center gap-3">

        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
          style={{ width: "350px",borderColor:"green" }}
        />
     
       <div className="position-relative"
         style={{cursor:"pointer"}}
         onClick={()=>navigate("/cart")}>

        <FaShoppingCart
          size={24}
          style={{ cursor: "pointer" }}
        />
         <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
          {cartItems.length}
         </span>
         </div>
        <FaUserCircle
          size={28}
          style={{ cursor: "pointer" }}
          onClick={()=>navigate("/profile")}
        />
      </div>

    </nav>
  );
}

export default Navbar;