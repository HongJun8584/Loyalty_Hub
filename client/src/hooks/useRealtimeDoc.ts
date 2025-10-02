import { useEffect, useState } from "react";
import { doc, onSnapshot, DocumentData, DocumentReference } from "firebase/firestore";
import { db } from "../lib/firebase";

export function useRealtimeDoc<T = DocumentData>(refPath: string | DocumentReference | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!refPath) {
      setLoading(false);
      return;
    }
    
    const ref = typeof refPath === "string" ? doc(db, refPath) : (refPath as DocumentReference);
    setLoading(true);
    
    const unsub = onSnapshot(
      ref,
      (snap) => {
        setData((snap.exists() ? snap.data() : null) as T);
        setLoading(false);
      },
      (err) => { 
        setError(err); 
        setLoading(false); 
      }
    );
    
    return () => unsub();
  }, [refPath]);

  return { data, loading, error };
}
