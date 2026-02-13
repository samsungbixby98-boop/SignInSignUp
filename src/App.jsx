import { AuthProvider } from "./context/AuthContext";
import AuthLayout from "./components/AuthLayout";


function App() {
return (
<AuthProvider>
<AuthLayout />
</AuthProvider>
);
}


export default App;