import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbarcomponent from "./NavbarComponent";

const SignInComponent = () => {
    let [email, updateEmail] = useState("");
    let [password, updatepassword] = useState("");



    let [loading, setLoading] = useState("");
    let [error, seterror] = useState("");
    let [succes, setsucces] = useState("");
    ///hopok usenavigate for autimaticaslly change the url
    let navigator = useNavigate();



    const handlesubmit = async (e) => {
        e.preventDefault();
        seterror("");
        setsucces("");
        setLoading("please wait....");
        try {
            //create the form data
            const User_data = new FormData();
            //add the email and password
            User_data.append("email", email)
            User_data.append("password", password)
            // use axios send data to server
            const response = await axios.post("https://lumadi.alwaysdata.net/api/signin", User_data)
            console.log(response);
            if (response.data.user) {
                setLoading("");
                setsucces(response.data.message);
                localStorage.setItem("user", JSON.stringify(response.data.user));
                navigator("/"); 


            } else {
                setLoading("");
                seterror(response.data.message);
            }

        } catch (error) {
            setLoading("");
            seterror(error.message);

        }
    };




    return (
        <div>
            <Navbarcomponent />
            <h1>SignIn Component</h1>
            <div className="row justify-content-center mt-4">
                <div className="col-md-6 card shadow">
                    <h2>signin</h2>
                    <h5 className="text-warning">{loading}</h5>
                    <h5 className="text-danger">{error}</h5>
                    <h5 className="text-success">{succes}</h5>
                    <form onSubmit={handlesubmit}>



                        <input type="email"
                            className="form-control my-3"
                            placeholder="enter your email"
                            required
                            onChange={(e) => { updateEmail(e.target.value) }}
                        />

                        <br />
                        <input type="password"
                            className="form-control my-3"
                            placeholder="enter your password"
                            required
                            onChange={(e) => { updatepassword(e.target.value) }}

                        />

                        <br />

                        <button className="btn btn-danger my-3">signin</button>
                        <br />
                        <Link to="/signup">dont have an account? signup</Link>






                    </form>
                </div>
            </div>
        </div>
    );
}
export default SignInComponent;