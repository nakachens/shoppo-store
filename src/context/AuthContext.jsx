import React, { Children } from "react";
import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null);

     const login = (username)=>{
        setUser({name: username});
     };
     
     const signup = (username)=>{
        setUser({name: username});
     }; 

     const logout = () => {
        setUser(null);
     };

     return(
        <AuthContext.Provider value={{user,login,signup, logout}}>
            {children}
        </AuthContext.Provider>
     );
};