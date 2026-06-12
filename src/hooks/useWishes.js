// Real-time wishes hook using Firebase Firestore
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

// ⚠️ TROJAN HORSE — The celebrant's secret trigger phrase
// Tell Comr. Sanusi to type exactly this as his wish message
export const CELEBRANT_TRIGGER = "Sanusi a Winner";

export function useWishes() {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Real-time listener
  useEffect(() => {
    const q = query(collection(db, "wishes"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
        }));
        setWishes(data);
        setLoading(false);
      },
      (err) => {
        console.error("Firestore error:", err);
        setError(err);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  // Submit a wish — returns 'celebrant' if trigger detected
  const submitWish = async ({ name, message }) => {
    const trimmedMessage = message.trim();

    // Check if celebrant trigger
    if (trimmedMessage.toLowerCase() === CELEBRANT_TRIGGER.toLowerCase()) {
      return { type: "celebrant" };
    }

    // Regular wish — save to Firestore
    try {
      await addDoc(collection(db, "wishes"), {
        name: name.trim() || "Anonymous",
        message: trimmedMessage,
        createdAt: serverTimestamp(),
      });
      return { type: "wish" };
    } catch (err) {
      console.error("Error submitting wish:", err);
      throw err;
    }
  };

  return { wishes, loading, error, submitWish };
}
