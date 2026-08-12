import {useState} from "react";


function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  return (
    <div
      className="d-flex"
      style={{
        minHeight: "100vh",
        backgroundColor: "#edf8ef",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          backgroundColor: "#198754",
          color: "white",
          padding: "20px",
        }}
      >
        {/* <h3
          className="fw-bold mb-4"
          style={{
            lineHeight: "1.3",
          }}
        >
          🛒 HappyBasket
          <br />
          Admin
        </h3> */}

        <div className="text-center mb-5">
            <h1 style={{fontSize:"3rem"}}>🛒</h1>
                <h3 className="fw-bold ">HappyBasket</h3>
                    <h4>
                       Admin Panel
                    </h4>
                
            
        </div>

        <div className="d-flex flex-column gap-3">
          {/* <h4>📊 Dashboard</h4> */}
          <button className={`btn text-start ${
               activeMenu === "dashboard"
                ? "btn-light text-success"
                    : "btn-success text-white"
                    }`}
                onClick={() => setActiveMenu("dashboard")}
                >📊 Dashboard</button>
            
            <button className={`btn text-start ${
               activeMenu === "products"
                ? "btn-light text-success"
                    : "btn-success text-white"
                    }`}
                onClick={() => setActiveMenu("products")}
                > 🛒Products</button>

            <button className={`btn text-start ${
               activeMenu === "orders"
                ? "btn-light text-success"
                    : "btn-success text-white"
                    }`}
                onClick={() => setActiveMenu("orders")}
                > 📦 Orders</button>

            <button className={`btn text-start ${
               activeMenu === "stock"
                ? "btn-light text-success"
                    : "btn-success text-white"
                    }`}
                onClick={() => setActiveMenu("stock")}
                >📋Stock</button>

                <button className="btn btn-danger mt-4 mx-auto"
                style={{width:"120px",
                    display:"block",
                }}
                onClick={() => {
                    localStorage.clear();
                    window.location.href = "/login";
                }}
                >Logout</button>

          
        </div>
      </div>

      {/* Main Content */}
      <div
        className="flex-grow-1 p-5"
        style={{
          backgroundColor: "#edf8ef",
          overflow: "auto",
        }}
      >
        <h1
          className="fw-bold text-success mb-3"
          style={{ fontSize: "2rem" }}
        >
          Welcome Admin! Manage your store effectively.
        </h1>

        <p
          className="text-muted mb-5"
          style={{ fontSize: "1rem" }}
        >
          Manage products, view orders, and keep track
          of stock levels all in one place.
        </p>

        {/* Cards */}
        <div className="row g-4">
          <div className="col-md-3">
            <div
              className="card shadow-sm border-success"
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body text-center">
                <h2>🛒</h2>

                <h6>Total Products</h6>

                <h4 className="text-success fw-bold">
                  3
                </h4>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div
              className="card shadow-sm border-success"
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body text-center">
                <h2>📦</h2>

                <h6>Total Orders</h6>

                <h4 className="text-success fw-bold">
                  15
                </h4>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div
              className="card shadow-sm border-warning"
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body text-center">
                <h2>⚠️</h2>

                <h6>Low Stock Items</h6>

                <h4 className="text-warning fw-bold">
                  1
                </h4>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div
              className="card shadow-sm border-primary"
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body text-center">
                <h2>👤</h2>

                <h6>Total Users</h6>

                <h4 className="text-primary fw-bold">
                  10
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div
          className="card shadow-sm mt-5"
          style={{
            borderRadius: "15px",
          }}
        >
          {/* <div className="card-body">
            <h4 className="fw-bold text-success mb-3">
              Recent Activity
            </h4>

            <ul className="list-group">
              <li className="list-group-item">
                ✅ New order placed
              </li>

              <li className="list-group-item">
                ✅ Product stock updated
              </li>

              <li className="list-group-item">
                ✅ New user registered
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;