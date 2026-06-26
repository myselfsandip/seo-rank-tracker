import type { AxiosInstance } from "axios";
import axios from "axios";
import { createContext, useContext, useState, type ReactNode } from "react";

interface User {
    id: string;
    name: string;
    email: string;
    plan: string;
    analysisCount?: number;
}

interface AppContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    api: AxiosInstance;
    login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
    register: (name: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>;
    logout: () => void;
}

export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
    const [loading, setLoading] = useState(true);

    const api = axios.create({
        baseURL: `${BACKEND_URL}/api/v1`,
    });

    api.interceptors.request.use((config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    const loadUser = async () => {
        if(!token) {
            setLoading(false);
            return;
        }
        try {
            const {} = await api.get("/auth/user")
        } catch (error) {
            
        }
    }
    const register = async () => {
        //
    }
    const login = async () => {
        //
    }
    const logout = async () => {
        //
    }


    const value = { user, token, loading, api, login, register, logout };
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}


export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp must be used within AppProvider");
    return context;
}