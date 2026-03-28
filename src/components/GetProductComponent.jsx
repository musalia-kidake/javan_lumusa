import axios from "axios";
import { useEffect, useState } from "react";
import Navbarcomponent from "./NavbarComponent";
import { useNavigate } from "react-router-dom";

const GetproductComponent = () => {
  let [products, setproducts] = useState([]);
  let [loading, setloading] = useState("");
  let [error, seterror] = useState("");
  let [poloshirt, setpoloshirt] = useState("");
  let [jeans, setjeans] = useState([]);
  let [short, setshort] = useState([]);
  let [hat, sethat] = useState([]);
  let [sweater, setsweater] = useState([]);
  let [croptees, setcroptees] = useState([]);
  let [jacket, setjacket] = useState([]);
  let [suit, setsuit] = useState([]);
  let [flipflop, setflipflop] = useState([]);
  let [gymclothjes, setgymclothes] = useState([]);
  let [tailcoat, settailcoat] = useState([]);





  let [search_word, setsearch_word] = useState("");
  let navigator = useNavigate();
  let [filtered, setFilteredproducts] = useState([])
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
      seterror(error.message);
    }
  };
  useEffect(() => {
    getproducts();
  }, []);
  const handleSearch = (search_word) => {
    let filtered_cat = products.filter((product) => product.product_name.includes(search_word))
    setFilteredproducts(filtered_cat)
  }
  useEffect(() => { handleSearch(search_word) }, [search_word])

  return (
    <div className="row">
      <Navbarcomponent />
      <h3>Available products</h3>
      <h6 className="text-warning">{loading}</h6>
      <h6 className="text-danger">{error}</h6>

      <input type="text"
        placeholder="search product name"
        className="form-control"
        value={search_word}
        onChange={(e) => { setsearch_word(e.target.value) }}
      />

      {filtered.map((product) => (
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
              <button className="btn btn-dark" onClick={() => { navigator("/makepayment", { state: { product } }) }}>purchase now</button>
            </div>
          </div>
        </div>
      ))}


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
              <button className="btn btn-dark" onClick={() => { navigator("/makepayment", { state: { product } }) }}>purchase now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GetproductComponent;
