import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";


export default function SignIn() {
const { setIsAuth, setUser } = useContext(AuthContext);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");


// Derived State Validation
const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);("@");
const isPasswordValid = password.length >= 8;
const isValid = isEmailValid && isPasswordValid;


function handleLogin(e) {
e.preventDefault();


if (!isValid) {
setError("Invalid email or password (min 6 chars)");
return;
}


setUser(email);
setIsAuth(true);
}


return (
<form className="auth-form" onSubmit={handleLogin}>
<h2>Sign In</h2>


<input type="email" placeholder="Email"
value={email} onChange={(e) => setEmail(e.target.value)} />
{!isEmailValid && email && <p className="error">Enter valid email</p>}


<input type="password" placeholder="Password"
value={password} onChange={(e) => setPassword(e.target.value)} />
{!isPasswordValid && password && <p className="error">Min 6 characters</p>}


{error && <p className="error">{error}</p>}


<button disabled={!isValid}>Login</button>
</form>
);
}