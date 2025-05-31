import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, sendPasswordResetEmail } from "firebase/auth";
import { auth } from '../firebase.init';

export const AuthContext=createContext(null);
const provider = new GoogleAuthProvider();
const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser=(email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signOutUser=()=>{
        setLoading(true);
        return signOut(auth)
    }

    const googleSignIn=()=>{
        setLoading(true);
        return signInWithPopup(auth, provider)
    }

    const signInUser=(email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password)
    }
    
    const resetPassword=(email)=>{
        setLoading(true);
        return sendPasswordResetEmail(auth, email)
    }

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
          console.log(currentUser);
          setUser(currentUser);
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => {
        unsubscribe();
      };
    }, []);

    const userData = {
      user,
      loading,
      createUser,
      signInUser,
      signOutUser,
      googleSignIn,
      resetPassword
    };
    return (
        <AuthContext value={userData}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;