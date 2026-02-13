import { createContext, useState } from "react";


export const AuthContext = createContext();


export function AuthProvider({ children }) {
const [isAuth, setIsAuth] = useState(false);
const [user, setUser] = useState(null);


return (
<AuthContext.Provider value={{ isAuth, setIsAuth, user, setUser }}>
{children}
</AuthContext.Provider>
);
}