import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";


export default function SignUp() {
const { setIsAuth, setUser } = useContext(AuthContext);
const [email, setEmail] = useState("");
const [pass, setPass] = useState("");
const [confirm, setConfirm] = useState("");


const isEmailValid = email.includes("@");
const isPassValid = pass.length >= 8;
const isMatch = pass === confirm;
const isValid = isEmailValid && isPassValid && isMatch;


function handleSignup(e) {
e.preventDefault();
if (!isValid) return;
setUser(email);
setIsAuth(true);
}


return (
<form className="auth-form" onSubmit={handleSignup}>
<h2>Sign Up</h2>


<input type="email" placeholder="Email" value={email}
onChange={(e) => setEmail(e.target.value)} />
{!isEmailValid && email && <p className="error">Invalid email</p>}


<input type="password" placeholder="Password" value={pass}
onChange={(e) => setPass(e.target.value)} />
{!isPassValid && pass && <p className="error">Min 6 characters</p>}


<input type="password" placeholder="Confirm Password" value={confirm}
onChange={(e) => setConfirm(e.target.value)} />
{!isMatch && confirm && <p className="error">Passwords not matching</p>}


<button disabled={!isValid}>Create Account</button>
</form>
);
}