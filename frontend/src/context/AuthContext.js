// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('login_user');
        if (storedUser) {
            const parsed = JSON.parse(storedUser);
            if (!parsed.role) parsed.role = 'user';
            if (!parsed.password) parsed.password = ''; // 兼容旧数据
            setUser(parsed);
        }
    }, []);

    const login = (username, password, role = 'user') => {
        const userObj = { username, password, role }; // 保存密码
        localStorage.setItem('login_user', JSON.stringify(userObj));
        setUser(userObj);
    };

    const logout = () => {
        localStorage.removeItem('login_user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}