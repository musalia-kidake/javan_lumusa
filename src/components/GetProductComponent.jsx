import axios from "axios";
import { useEffect, useState } from "react";
import Navbarcomponent from "./NavbarComponent";
import { useNavigate } from "react-router-dom";

const GetproductComponent = () => {
  let [products, setproducts] = useState([]);
  let [loading, setloading] = useState("");
  let [error, seterror] = useState("");
  let navigator = useNavigate();
  //    base url for images from server
  const img_url = "https://lumadi.alwaysdata.net/static/images/";

  // create function to fetch products from backend api
  const getproducts = async () => {
    seterror("");
    setloading("fetching products.please wait...");

    try {
      const response = await axios.get(
        "https://lumadi.alwaysdata.net/api/get_products",
      );
      console.log(response);
      if (response.status === 200) {
        setloading("");
        setproducts(response.data);
      }
    } catch (error) {
      setloading("");
      seterror(error.maessage);
    }
  };
  useEffect(() => {
    getproducts();
  }, []);
  return (
    <div className="row">
      <Navbarcomponent />
      <h3>Available products</h3>
      <h6 className="text-warning">{loading}</h6>
      <h6 className="text-danger">{error}</h6>
      {products.map((product) => (
        <div className="col-md-3 justify-content-centre mb-4">
          <div className="card shadow card -margin">
            <img
              src={img_url + product.product_image}
              alt=""
              className="product_img mt-4"
            />
            <div className="card-body">
              <h5 className="mt-2"> {product.product_name}</h5>
              <p className="text-muted"> {product.product_description}</p>
              <b className="text-warning">{product.product_cost}</b>
              <br />
              <br />
              <button className="btn btn-dark" onClick={() => { navigator("/makepayment",{state:{product}}) }}>purchase now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GetproductComponent;
