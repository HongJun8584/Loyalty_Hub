import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, db } from "../lib/firebase";
import { 
  signInAnonymously, 
  onAuthStateChanged, 
  User as FirebaseUser 
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import type { User, CustomerProfile } from "@shared/types";

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  user: User | null;
  profile: CustomerProfile | null;
  loading: boolean;
  signUp: (fullName: string, phoneE164: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      
      if (fbUser) {
        const userDoc = await getDoc(doc(db, "users", fbUser.uid));
        const profileDoc = await getDoc(doc(db, "customer_profile", fbUser.uid));
        
        if (userDoc.exists()) {
          setUser(userDoc.data() as User);
        }
        
        if (profileDoc.exists()) {
          setProfile(profileDoc.data() as CustomerProfile);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = async (fullName: string, phoneE164: string) => {
    let fbUser = firebaseUser;
    
    if (!fbUser) {
      const credential = await signInAnonymously(auth);
      fbUser = credential.user;
    }

    const token = generateToken();
    const userData: User = {
      id: fbUser.uid,
      firstName: fullName,
      phoneE164,
      token,
      createdAt: Date.now()
    };

    const profileData: CustomerProfile = {
      joined: true,
      onboardingSeen: false,
      preferences: {
        promos: true
      },
      notes: []
    };

    await setDoc(doc(db, "users", fbUser.uid), userData);
    await setDoc(doc(db, "customer_profile", fbUser.uid), profileData);

    const loyaltyData = {
      userId: fbUser.uid,
      outletId: "default",
      points: 0,
      stamps: {},
      rewards: [],
      lastActivity: Date.now()
    };
    await setDoc(doc(db, "customer_loyalty", fbUser.uid), loyaltyData);

    setUser(userData);
    setProfile(profileData);
  };

  const logout = async () => {
    await auth.signOut();
    setUser(null);
    setProfile(null);
  };

  function generateToken(): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let token = "";
    for (let i = 0; i < 6; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  }

  return (
    <AuthContext.Provider value={{ firebaseUser, user, profile, loading, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
