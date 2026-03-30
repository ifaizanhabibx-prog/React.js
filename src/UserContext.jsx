import React, { Children, createContext, useState } from "react";

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
    
    const [user, setUser] = useState({ name: "Faizan", role: "Developer" });

    const [items, setItems] = useState([]);
    // Add this new state!
    // const [items, setItems] = useState(["Apple", "Mango"]); 

    return (
        // Pass both user and items through the value object
        <UserContext.Provider value={{ user, setUser, items, setItems }}>
            {children}
        </UserContext.Provider>
    );
};