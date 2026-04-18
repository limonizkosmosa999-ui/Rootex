"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { UserDoc, UserRole } from "@/lib/types";

type AuthState = {
  user: User | null;
  userDoc: UserDoc | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateRole: (role: UserRole) => Promise<void>;
  updateProfile: (patch: Partial<Pick<UserDoc, "name" | "address" | "avatarUrl">>) => Promise<void>;
  updateUserDoc: (patch: Record<string, unknown>) => Promise<void>;
};

const Ctx = createContext<AuthState | undefined>(undefined);

async function getOrCreateUserDoc(u: User): Promise<UserDoc> {
  const ref = doc(db, "users", u.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data() as UserDoc;

  const created: UserDoc = {
    userId: u.uid,
    email: u.email,
    role: "farmer",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, created, { merge: true });
  return created;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userDoc, setUserDoc] = useState<UserDoc | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u) {
        setUserDoc(null);
        setLoading(false);
        return;
      }
      try {
        const docData = await getOrCreateUserDoc(u);
        setUserDoc(docData);
      } finally {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      userDoc,
      loading,
      signIn: async (email, password) => {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      },
      signUp: async (email, password) => {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      },
      signOut: async () => {
        await signOut(auth);
      },
      updateRole: async (role) => {
        if (!auth.currentUser) return;
        const ref = doc(db, "users", auth.currentUser.uid);
        await setDoc(
          ref,
          { role, userId: auth.currentUser.uid, updatedAt: serverTimestamp() },
          { merge: true }
        );
        const snap = await getDoc(ref);
        if (snap.exists()) setUserDoc(snap.data() as UserDoc);
      },
      updateProfile: async (patch) => {
        if (!auth.currentUser) return;
        const ref = doc(db, "users", auth.currentUser.uid);
        await setDoc(
          ref,
          {
            ...patch,
            userId: auth.currentUser.uid,
            email: auth.currentUser.email,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
        const snap = await getDoc(ref);
        if (snap.exists()) setUserDoc(snap.data() as UserDoc);
      },
      updateUserDoc: async (patch) => {
        if (!auth.currentUser) return;
        const ref = doc(db, "users", auth.currentUser.uid);
        await setDoc(
          ref,
          {
            ...patch,
            userId: auth.currentUser.uid,
            email: auth.currentUser.email,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
        const snap = await getDoc(ref);
        if (snap.exists()) setUserDoc(snap.data() as UserDoc);
      },
    }),
    [user, userDoc, loading]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

