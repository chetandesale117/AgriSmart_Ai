import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Farmer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  farmName?: string;
  location?: string;
  createdAt: string;
}

interface AuthContextType {
  farmer: Farmer | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
}

interface SignupData {
  name: string;
  email: string;
  phone?: string;
  password: string;
  farmName?: string;
  location?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'agrismart_farmer';
const USERS_KEY = 'agrismart_users';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [farmer, setFarmer] = useState<Farmer | null>(null);

  useEffect(() => {
    // Load farmer from localStorage on mount
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setFarmer(JSON.parse(stored));
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const getUsers = (): Record<string, { password: string; farmer: Farmer }> => {
    const stored = localStorage.getItem(USERS_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return {};
      }
    }
    return {};
  };

  const saveUsers = (users: Record<string, { password: string; farmer: Farmer }>) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const users = getUsers();
    const user = users[email.toLowerCase()];

    if (user && user.password === password) {
      setFarmer(user.farmer);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user.farmer));
      return true;
    }

    return false;
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const users = getUsers();
    const emailLower = data.email.toLowerCase();

    // Check if user already exists
    if (users[emailLower]) {
      return false;
    }

    const newFarmer: Farmer = {
      id: crypto.randomUUID(),
      name: data.name,
      email: emailLower,
      phone: data.phone,
      farmName: data.farmName,
      location: data.location,
      createdAt: new Date().toISOString()
    };

    users[emailLower] = {
      password: data.password,
      farmer: newFarmer
    };

    saveUsers(users);
    setFarmer(newFarmer);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newFarmer));

    return true;
  };

  const logout = () => {
    setFarmer(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{
      farmer,
      isAuthenticated: !!farmer,
      login,
      signup,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
