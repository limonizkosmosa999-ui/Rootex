import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { ListingDoc, RequestDoc } from "@/lib/types";

export async function createListing(input: Omit<ListingDoc, "userId" | "createdAt">) {
  const u = auth.currentUser;
  if (!u) throw new Error("Not signed in");
  const payload: ListingDoc = {
    userId: u.uid,
    ...input,
    createdAt: serverTimestamp(),
  };
  await addDoc(collection(db, "listings"), payload);
}

export async function createRequest(input: Omit<RequestDoc, "userId" | "createdAt">) {
  const u = auth.currentUser;
  if (!u) throw new Error("Not signed in");
  const payload: RequestDoc = {
    userId: u.uid,
    ...input,
    createdAt: serverTimestamp(),
  };
  await addDoc(collection(db, "requests"), payload);
}

export async function toggleSaved(kind: "request" | "listing", targetId: string) {
  const u = auth.currentUser;
  if (!u) throw new Error("Not signed in");
  const id = `${u.uid}_${kind}_${targetId}`;
  const ref = doc(db, "saved", id);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    // soft delete pattern: overwrite with inactive marker
    await setDoc(ref, { userId: u.uid, kind, targetId, active: false, updatedAt: serverTimestamp() }, { merge: true });
  } else {
    await setDoc(
      ref,
      { userId: u.uid, kind, targetId, active: true, createdAt: serverTimestamp(), updatedAt: serverTimestamp() },
      { merge: true }
    );
  }
}

export async function getLatestRequests(max = 50) {
  const q = query(collection(db, "requests"), orderBy("createdAt", "desc"), limit(max));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as RequestDoc) }));
}

export async function getLatestListings(max = 50) {
  const q = query(collection(db, "listings"), orderBy("createdAt", "desc"), limit(max));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ListingDoc) }));
}

export async function getMyListings(max = 50) {
  const u = auth.currentUser;
  if (!u) throw new Error("Not signed in");
  const q = query(
    collection(db, "listings"),
    where("userId", "==", u.uid),
    orderBy("createdAt", "desc"),
    limit(max)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ListingDoc) }));
}

