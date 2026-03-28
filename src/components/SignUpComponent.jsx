import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbarcomponent from "./NavbarComponent";

const SignUpComponent = () => {
    let [username, updateUsername] = useState("")
    let [email, updateEmail] = useState("")
    let [phone, updatelephone] = useState("")
    let [password, updatepassword] = useState("")


    let [loading, setLoading] = useState("");

    let [error, seterror] = useState("");
    let [succes, setsucces] = useState("");
    const handlesubmit = async (e) => {
        e.preventDefault();
        //alert user
        seterror("");
        setsucces("");
        setLoading(" submitting data!Please wait...")
        console.log(username, email, password, phone);
        //try send data to backend api
        try {
            //create form data
            const User_data = new FormData();
            User_data.append('username', username);
            User_data.append("email", email);
            User_data.append("phone", phone);
            User_data.append("password", password);



            const response = await axios.post("https://lumadi.alwaysdata.net/api/signup", User_data);
            console.log(response);
            setsucces(response.data.message)
            setLoading("")

        } catch (error) {

            console.log(error);
            setLoading("");
            seterror(error.message);


        }
    }
    return (
        <div className="row justify-content-center mt-4">
            <Navbarcomponent />
            <div className="col-md-6 card shadow p-4">
                <h2>create account</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{succes}</h5>
                <form onSubmit={handlesubmit}>
                    <input
                        type="text"
                        className="form-control my-3"
                        placeholder=" Enter username"
                        onChange={(e) => { updateUsername(e.target.value) }}
                        required
                        value={username}
                    /> <br />
                    <input type="email"
                        className="form-control my-3"
                        placeholder="Enter Email"
                        onChange={(e) => { updateEmail(e.target.value) }}
                        required
                        value={email}
                    /><br />
                    <input type="tel"
                        className="form-control my-3"
                        placeholder="Enter Phone number"
                        onChange={(e) => { updatelephone(e.target.value) }}
                        required
                        value={phone}
                    /><br />
                    <input type="password"
                        className="form-control my-3"
                        placeholder="Enter password" onChange={(e) => { updatepassword(e.target.value) }}
                        required
                        value={password}
                    />

                    <button className="btn btn-danger">signup</button> <br />

                    <Link to="/signin">already have an account?signin</Link>
                </form>
            </div>
        </div>
    );
}
export default SignUpComponent;