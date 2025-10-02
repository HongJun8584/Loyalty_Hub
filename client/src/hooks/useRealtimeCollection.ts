import { useEffect, useState } from "react";
import { collection, query, onSnapshot, Query, DocumentData } from "firebase/firestore";
import { db } from "../lib/firebase";

export function useRealtimeCollection<T = DocumentData>(q: Query | null) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!q) {
      setLoading(false);
      setData([]);
      return;
    }

    setLoading(true);
    
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
        setData(items);
        setLoading(false);
        setError(null);
      },
      (err) => { 
        setError(err); 
        setLoading(false); 
      }
    );
    
    return () => unsub();
  }, [q]);

  return { data, loading, error };
}
