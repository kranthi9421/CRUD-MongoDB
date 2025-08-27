'use client'

import React, {useState } from 'react';

type AuthContextType = {
    name: string;
};

 const AuthContext = React.createContext({} as AuthContextType);

 export const AuthProvider = ({children}:{children: React.ReactNode}) => {
    const [name] = useState('Kranthi');
    return (
        <AuthContext.Provider value={{name}}>
            {children}
        </AuthContext.Provider>
    );
};

export const UseAuth = () => React.useContext(AuthContext);