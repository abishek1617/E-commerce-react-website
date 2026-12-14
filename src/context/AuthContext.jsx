import { createContext , useState } from "react"

export const AuthContext = createContext(localStorage.getItem("currentUserEmail") ?{email:localStorage.getItem("currentUserEmail")} : null);

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    function signUp(email , password){
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        if(users.find(u=>u.email === email)){
            return {success : false , error :"Email already exists"};
        }
        const newUser = {email , password};
        users.push(newUser);
        localStorage.setItem("users",JSON.stringify(users));
        localStorage.setItem("currentUserEmail",JSON.stringify(newUser));

        setUser(email);
        return {success: true};
    }

    function login(email , password){
        const users =JSON.parse(localStorage.getItem('users') || "[]");
        const user = users.find(u=>u.email === email && u.password === password);
        if(user){
            localStorage.setItem("currentUserEmail",JSON.stringify(user));
            setUser(email);
            return {success : true};
        }
    }

    function logout(){
        localStorage.removeItem("currentUserEmail");
        setUser(null);
    }

    return <AuthContext.Provider value={{signUp , user , logout , login}}>{children}</AuthContext.Provider>
}