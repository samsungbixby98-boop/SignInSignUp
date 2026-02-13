import { useState, useContext } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import Navbar from "./Navbar";
import { AuthContext } from "../context/AuthContext";
import "../styles/layout.css";


export default function AuthLayout() {
const [page, setPage] = useState("signin");
const { isAuth, user } = useContext(AuthContext);


return (
<div className="layout-container">
<Navbar />


{isAuth ? (
<h2 className="welcome">Welcome, {user}</h2>
) : (
<div className="auth-box">
<div className="tab-buttons">
<button onClick={() => setPage("signin")}>Sign In</button>
<button onClick={() => setPage("signup")}>Sign Up</button>
</div>


{page === "signin" ? <SignIn /> : <SignUp />}
</div>
)}
</div>
);
}