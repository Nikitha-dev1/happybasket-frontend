import { useNavigate } from "react-router-dom";
import "./HeroSlider.css";
function HeroSlider() {
  const navigate = useNavigate();

  return (
    <div
      id="happyBasketCarousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      style={{ height: "100vh" ,width:"100vw"}}
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div
            className="d-flex flex-column justify-content-center align-items-center text-center bg-success text-white"
            style={{ height: "100vh",width:"100vw" ,background: "linear-gradient(135deg, #00b14f, #36d399)"}}
          >
            <h1 className="display-3 fw-bold">
              Fresh Groceries 🥬
            </h1>
            <p className="fs-4 mt-3">
              Delivered to your doorstep.
            </p>
          </div>
        </div>

        
        <div className="carousel-item">
          <div
            className="d-flex flex-column justify-content-center align-items-center text-center bg-warning"
            style={{ height: "100vh",width:"100vw", background: "linear-gradient(135deg, #f97316, #facc15)" }}
          >
            <h1 className="display-3 fw-bold">
              Delivery In Minutes ⚡
            </h1>
            <p className="fs-4 mt-3">
              Fast, reliable and affordable.
            </p>
          </div>
        </div>

        <div className="carousel-item">
          <div
            className="d-flex flex-column justify-content-center align-items-center text-center bg-info text-white"
            style={{ height: "100vh",width:"100vw", background: "linear-gradient(135deg, #0ea5e9, #0284f4)", }}
          >
            <h1 className="display-3 fw-bold">
              50,000+ Products 🛒
            </h1>
            <p className="fs-4 mt-3">
              Fruits, Dairy, Snacks, Beauty & More.
            </p>
          </div>
        </div>

        <div className="carousel-item">
                   <div  className="d-flex flex-column justify-content-center align-items-center text-center text-white"
                     style={{  height: "100vh", width: "100vw", background: "linear-gradient(135deg, #0f172a, #334155)"}}      
                         > 
                         <h1 className="hero-title">
                            HappyBasket ✨</h1>
                        <p className="fs-3 mt-4"> Fresh • Fast • Affordable </p>
                         <div className="mt-5"> 
                            <button className="btn btn-success btn-lg me-3 px-5" onClick={() => navigate("/login")}>
                                Login
                            </button>
                            <button className="btn btn-outline-light btn-lg px-5" onClick={() => navigate("/register")}>
                                Register
                            </button>
                        </div>
                    </div>
                </div>

            </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#happyBasketCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#happyBasketCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
        </button>
    </div>
);
}

export default HeroSlider;