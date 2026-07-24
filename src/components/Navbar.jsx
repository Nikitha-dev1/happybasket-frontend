import { FaShoppingCart, FaUserCircle } from "react-icons/fa";

function Navbar({searchTerm,setSearchTerm}) {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-1.5">

      <h3
        className="fw-bold text-success m-0"
        style={{ cursor: "none" }}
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

        <FaShoppingCart
          size={24}
          style={{ cursor: "pointer" }}
        />

        <FaUserCircle
          size={28}
          style={{ cursor: "pointer" }}
        />
      </div>

    </nav>
  );
}

export default Navbar;