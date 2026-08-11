// import Navbar from "../components/Navbar";

// const products = [
//   {
//     id: 1,
//     name: "Apple",
//     category: "Fruits",
//     price: 120,
//     image: "https://via.placeholder.com/200"
//   },
//   {
//     id: 2,
//     name: "Milk",
//     category: "Dairy",
//     price: 60,
//     image: "https://via.placeholder.com/200"
//   },
//   {
//     id: 3,
//     name: "Chips",
//     category: "Snacks",
//     price: 40,
//     image: "https://via.placeholder.com/200"
//   }
// ];

// function ProductPage() {
//   return (
//     <>
//     <Navbar />

//       {/* <h1>Products Page</h1> */}
//     <div className="container mt-5">
//          <div className="d-flex align-items-center justify-content-between mb-4">
//                <h2 className="fw-bold m-0">All Products</h2>

//             <select className="form-select w-auto">
//                 <option>All Categories</option>
//                 <option value="fruits">Fruits</option>
//                 <option value="vegetables">Vegetables</option>
//                 <option value="dairy">Dairy</option>
//                 <option value="sweets">Sweets & Chocolates</option>
//                 <option value="snacks">Snacks & Drinks</option>
//                 <option value="dairy">Beauty & Personal Care</option>
//                 <option value="gadgets">Gadgets</option>
//                 <option value="icecream">Icecreams</option>
//                 <option value="grocery">Grocery & Kitchen</option>
//             </select>

//  <div className="row g-4">
//   {products.map((product) => (
//     <div
//       className="col-md-3 mb-4 col-sm-6"
//       key={product.id}
//     >
//       <div className="card h-100 shadow-sm">

//         {product.image} 

//         <div className="card-body">

//           <h5>{product.name}</h5>

//           <p className="text-muted">
//             {product.category}
//           </p>

//           <h6 className="text-success">
//             ₹{product.price}
//           </h6>

//           <button className="btn btn-success w-100">
//             Add to Cart
//           </button>

//         </div>

//       </div>
//     </div>
//   ))}
// </div>
//         </div>
//         </div>
    
//     </>
//   );
// }

// export default ProductPage;


import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { getAllProducts, getAllCategories } from "../services/productService";
import {FaShoppingBasket} from 'react-icons/fa';
import {useContext} from 'react';
import { CartContext } from "../context/CartContext";
import "../components/Styling.css";
import "../pages/Products.css";

function ProductPage() {
const [products,setProducts]=useState([]);
const [categories,setCategories]=useState([]);
const [selectedCategory,setSelectedCategory]=useState("");
const [searchTerm,setSearchTerm]=useState("");



useEffect(()=>{
  loadProducts();
  loadCategories();
},[]);

const loadProducts=async()=>{
  try{
    const data=await getAllProducts();
    setProducts(data);
  }catch(error){
    console.error("Error fetching products:", error);
  }
}

const loadCategories=async()=>{
  try{
    const data=await getAllCategories();
    setCategories(data);
    console.log("Categories:", data);
  }catch(error){
    console.error("Error fetching categories:", error);
  }
}

// const {cartItems}=useContext(CartContext);
// console.log(cartItems);

// const {addToCart}=useContext(CartContext);
const {cartItems,addToCart}=useContext(CartContext);
console.log(cartItems);

// console.log("Products:", products);
// console.log("Categories:", categories);

// const filteredProducts =
//   selectedCategory === ""
//     ? products
//     : products.filter(
//         (product) =>
//           product.categoryName === selectedCategory
//       );

const filteredProducts = products.filter((product) => {

  const categoryMatch =
    selectedCategory === ""
      ? true
      : product.categoryName === selectedCategory;

  const searchMatch =
    product.name
      .toLowerCase()
      .split(" ")
      .some((word) => word.startsWith(searchTerm.toLowerCase())) ||
    product.categoryName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  return categoryMatch && searchMatch;
});


  return (
  <>
    <Navbar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      className="navbar navbar-expand-lg shadow-sm"
      style={{ backgroundColor: "#edf8ef",
        borderBottom: "1px solid #198754",
       }}
        
    
    />
   

    <div style={{ minHeight: "100vh",backgroundColor:"#edf8ef",
      width:"100%",paddingTop:"10px",paddingBottom:"20px"
     }}>
    <div className="container mt-3">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h2 className="fw-bold m-0"
        style={{color:"#198754",
          fontSize:"1.8rem"
        }}
        >
          All Products
        </h2>

        <select
          className="form-select w-auto"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.name}
            >
              {category.name}
            </option>
          ))}
        </select>

      </div>

      {/* Product Grid */}

      <div className="row g-3">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              className="col-lg-3 col-md-4 col-sm-6"
              key={product.id}
            >
              <div
                className="card border-1 shadow-sm h-100 product-card"
                style={{
                  minHeight: "240px",
                  borderColor: "green",
                }}
              >
                 <img src={product.image}  alt={product.name}
                  className="card-img-top p-3 mx-auto"
                  style={{
                    height: "100px",
                    width: "100px",
                    objectFit: "contain",
                  }}
                />

                <div className="card-body p-3 text-center">

                  <h5 className="fw-bold mb-1">
                    {product.name}
                  </h5>

                  <p className="text-muted mb-1">
                    {product.description}
                  </p>
                  <p className="fw-semibold mb-2"
                  style={{color:product.availability==="In Stock" ? "#198754":"#dc3545"}}>
                    {product.availability==="In Stock" ? "In Stock ✅":"Out of Stock ❌"}
                  </p>

                  {product.stockQuantity>0 && product.stockQuantity <=5 (
                    <div classname="mb-2">
                      <span className="badge bg-warning text-dark">Only few left 🔥</span>
                    </div>
                  )}

                  <h5 className="text-success mb-3">
                    ₹{product.price}
                  </h5>

                  <button className={`fw-bold btn-sm w-100 d-flex align-items-center justify-content-center gap-2 cart-btn
                   ${product.stockQuantity===0? "btn btn-secondary":"btn btn-success"}`}
                  onClick={()=>addToCart(product)}>
                    <FaShoppingBasket />
                    {product.stockQuantity===0? "Out of Stock" : "Add to Cart"}
                    {/* Add to Cart */}
                  </button>

                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 d-flex justify-content-center align-items-center ">
            <div className="card border-danger shadow-sm text-center p-5"
             style={{ maxWidth: "500px",    
                      padding: "50px",
                      backgroundColor: "#f8fff8",
                      borderRadius: "15px"   }}>
              <h3 className="text-danger">
                Product Not Available ❌
              </h3>

              <p className="mb-0 text-muted">
                Try searching another product.
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
    </div>
  </>
)};
export default ProductPage;