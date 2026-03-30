import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock persisting auth for demo simplicity on mobile
        const loadUser = async () => {
            const user = await AsyncStorage.getItem('@user');
            if (user) {
                setCurrentUser(JSON.parse(user));
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    const login = async (email, password) => {
        const user = { uid: 'mock_uid_123', email };
        await AsyncStorage.setItem('@user', JSON.stringify(user));
        setCurrentUser(user);
    };
    
    const signup = async (email, password) => {
        return login(email, password);
    };

    const logout = async () => {
        await AsyncStorage.removeItem('@user');
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        login,
        signup,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
