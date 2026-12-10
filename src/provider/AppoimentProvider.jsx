import { useReducer, useEffect, useState } from "react";
import { AppoimentContext } from "../context/AppoimentContext";
import {
  AppoimentReducer,
  AppoimentsInitialState,
} from "../reducer/AppoimentReducer";
import { collection, onSnapshot, db, query } from "../firebase/config";
import { toast } from "react-toastify";

export default function MyProvider({ children }) {
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const [AppoimentsState, dispatchAppoiments] = useReducer(
    AppoimentReducer,
    AppoimentsInitialState,
  );

  useEffect(() => {
    setIsPending(true);
    let ref = query(collection(db, "appoiments"));

    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        let results = [];
        snapshot.docs.forEach((doc) => {
          // console.log(doc.id);
          results.push({ ...doc.data(), id: doc.id });
        });

        // update state
        setError(null);
        setIsPending(false);
        dispatchAppoiments({ type: "SET_ITEMS", payload: results });
      },
      (err) => {
        toast.error(`"Error .."+${err.message} `);
        console.log(error);
        if (!isCancelled) {
          setError(err);
          setIsPending(false);
        }
      },
    );

    // unsubscribe on unmount
    return () => unsubscribe();
  }, []);

  const value = { AppoimentsState, dispatchAppoiments };
  return (
    <AppoimentContext.Provider value={value}>
      {children}
    </AppoimentContext.Provider>
  );
}
