import react, { createContext, useContext, ReactNode, useState, useEffect, use } from 'react';
import { Account } from '../Api/agent';

interface User {
    displayName: string;
    username: string;
    token: string;
}

interface AuthenficationContextType {
    user: User | null;
    loading: boolean;
    login: (
        email: string, 
        password: string
    ) => Promise<void>;
    register: (
        displayName: string,
        username: string,
        bio: string,
        email: string,
        password: string
    ) => Promise<void>;
    logout: () => void;
}

const AuthenficationContext = createContext<AuthenficationContextType>({} as AuthenficationContextType);

export const AuthenficationProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const login = async (
        email: string,
        password: string
    ) => {
        try {
            const response = await Account.login({ 
                email,
                password
            });
            setUser(response.data);
            localStorage.setItem("token", response.data.token);
        } 
        catch (errors) {
            throw errors;
        }
    };

    const register = async (
        displayName: string,
        username: string,
        bio: string,
        email: string,
        password: string
    ) => {
        try {
            const response = await Account.register({
                displayName, 
                username, 
                bio,
                email, 
                password 
            });
            setUser(response.data);
            localStorage.setItem("token", response.data.token);
        } 
        catch (errors) {
            throw errors;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
    }

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            Account.current()
                .then((res) => setUser(res.data))
                .catch(() => setUser(null))
                .finally(() => setLoading(false));
        }
        else{
            setLoading(false);
        }
    }, []);

    return (
        <AuthenficationContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthenficationContext.Provider>
    );
};

export const useAuthenfication = () =>  useContext(AuthenficationContext);