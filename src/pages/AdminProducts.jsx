import {useEffect,useState} from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import { getAllProducts,createProduct,getAllCategories,updateProduct,deleteProduct} from "../services/productService";

function AdminProducts(){
    const [products,setProducts]=useState([]);
    const [showModal,setShowModal]=useState(false);
    const [categories,setCategories]=useState([]);
    const [editMode,setEditMode]=useState(false);

    useEffect(()=>{
        loadProducts();
        loadCategories();
    },[]);

    const loadProducts=async()=>{
        try{
            const data=await getAllProducts();
            setProducts(data);
        }catch(error){
            console.error("Error fetching products:",error);
        }
    };

    const [newProduct,setNewProduct]=useState({
        id:0,
        name:"",
        description:"",
        price:"",
        stockQuantity:"",
        categoryId:"",
        imageUrl:""
    });

    const loadCategories=async ()=>{
        try{
            const data=await getAllCategories();
            setCategories(data);

        }catch(error){
            console.error(error);
        }};
    
    const handleAddProduct=async()=>{
        try{
            await createProduct(newProduct);

            loadProducts();
            setNewProduct({
                name:"",
                description:"",
                price:"",
                stockQuantity:"",
                categoryId:"",
                imageUrl:""
            });
            setShowModal(false);
        }
        catch(error){
            console.error(error);
        }
    }

    const ActionButtons = (params) => {
  return (
    <>
      <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
          handleEditProduct(params.data)
        }
      >
        Edit
      </button>

      <button
        className="btn btn-danger btn-sm"
        onClick={() =>
          handleDeleteProduct(params.data.id)
        }
      >
        Delete
      </button>
    </>
  );
};

    const columnDefs=[
        {
            headerName:"Product Name",
            field:"name",
            flex:1,
        },
        {
        headerName:"Desciption",
            field:"description",
            flex:1.5,
    },
        {
            headerName:"Price",
            field:"price",
            flex:1,
            valueFormatter:(params)=>`₹${params.value}`,
        },
        {
          headerName:"Stock",
            field:"stockQuantity",
            flex:1,
        },
        {
            headerName:"Availability",
            field:"availability",
            flex:1,
        },
         {
        headerName: "Actions",
        cellRenderer: ActionButtons,
        flex: 1.5,
  },
    ];

   const handleEditProduct = (product) => {
    console.log("Edit Product:",product)

  setEditMode(true);

  setNewProduct({
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    stockQuantity: product.stockQuantity,
    categoryId: product.categoryId,
    imageUrl: product.imageUrl,
  });

  setShowModal(true);
};

const handleDeleteProduct = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    await deleteProduct(id);

    loadProducts();
  } catch (error) {
    console.error(error);
  }
};

const handleSaveProduct = async () => {

  try {

    if (editMode) {

      await updateProduct(
        newProduct.id,
        newProduct
      );

    } else {

      await createProduct(newProduct);

    }

    await loadProducts();

    setShowModal(false);

    setEditMode(false);

    setNewProduct({
      id:0,
      name:"",
      description:"",
      price:"",
      stockQuantity:"",
      categoryId:"",
      imageUrl:""
    });

  } catch (error) {
    console.error(error);
  }
};
   const defaultColDef={
    sortable:true,
    // filter:true,
    resizable:true,
   }

    return (
  <div className="card shadow-sm">
    <div className="card-body">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-success mb-0">
          Products Management
        </h3>

        <button
  className="btn btn-success"
  onClick={() => {
    setEditMode(false);

    setNewProduct({
      id: 0,
      name: "",
      description: "",
      price: "",
      stockQuantity: "",
      categoryId: "",
      imageUrl: "",
    });

    setShowModal(true);
  }}
>
  + Add Product
</button>
      </div>

      <div
        className="ag-theme-alpine"
        style={{
          height: "350px",
          width: "100%",
        }}
      >
        <AgGridReact
          rowData={products}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={5}
          animateRows={true}
        />
      </div>

      {showModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <div className="modal-dialog "
          style={{maxWidth:"650px"}}>
            <div className="modal-content">

              <div
                className="modal-header"
                style={{
                  backgroundColor: "#198754",
                  color: "white",
                }}
              >
                <h5 className="modal-title">
                  {editMode? "Update product":"Add Product"}
                </h5>

                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body"
            //   style={{maxWidth:"650px"}}>
            >

                <div className="mb-3">
                  <label className="form-label">
                    Product Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="2"
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Price
                    </label>

                    <input
                      type="number"
                      className="form-control"
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          price: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Stock Quantity
                    </label>

                    <input
                      type="number"
                      className="form-control"
                      value={newProduct.stockQuantity}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          stockQuantity: e.target.value,
                        })
                      }
                    />
                  </div>

                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Category
                  </label>

                  <select
                    className="form-select"
                    value={newProduct.categoryId}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        categoryId: e.target.value,
                      })
                    }
                  >
                    <option value="">
                      Select Category
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Image Url
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={newProduct.imageUrl}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        imageUrl: e.target.value,
                      })
                    }
                  />
                </div>

              </div>

              <div className="modal-footer">

                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-success"
                  onClick={handleSaveProduct}
                >
                  {editMode?"Update Product":"Save Product"}
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  </div>
);
}

export default AdminProducts;