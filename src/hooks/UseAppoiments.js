import {
  db,
  Timestamp,
  addDoc,
  updateDoc,
  collection,
  doc,
  deleteDoc,
  ref,
  storage,
  // auth,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from "../firebase/config";
import { useEffect, useState } from "react";
// import UseProductsContext from "../context/ProductContext";
import UseAppoimnetContext from "../context/AppoimentContext";
import { toast } from "react-toastify";

export const Appoiments = () => {
  const [isCancelled, setIsCancelled] = useState(false);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const { dispatchAppoiments } = UseAppoimnetContext();

  // *******************  Create   ***********************************
  const handleAdd = async (formData, collName) => {
    setError(null);
    setIsPending(true);

    const createdAt = Timestamp.fromDate(new Date());
    const AppoimentData = {
      ...formData,
      createdAt,
    };

    try {
      const ApoimentdocRef = await addDoc(
        collection(db, collName),
        AppoimentData,
      );

      await updateDoc(doc(db, collName, ApoimentdocRef.id), {
        id: ApoimentdocRef.id,
      });

      if (!isCancelled) {
        setIsPending(false);
        setError(null);
      }

      // Dispacht to useReducer
      dispatchAppoiments({ type: "ADD_ITEM" });
    } catch (err) {
      // console.log(err.message);
      toast.error(`"Error .."+${err.message} `);
      if (!isCancelled) {
        setError(err);
        setIsPending(false);
      }
    }
  };

  // **************************  Update ********************************

  const handleUpdate = async (id, formData, collName) => {
    setError(null);
    setIsPending(true);

    try {
      const docRef = doc(db, collName, id);
      await updateDoc(docRef, formData);

      if (!isCancelled) {
        setIsPending(false);
        setError(null);
      }
      dispatchAppoiments({ type: "UPDATE_ITEM", payload: { id, formData } });
      // dispatchAppoiments({ type: "SET_ITEMS", payload: { id, newFormData } });
    } catch (err) {
      toast.error(`"Error .."+${err.message} `);
      if (!isCancelled) {
        setError(err);
        setIsPending(false);
      }
    }
  };

  //  **************************  Delete ******************************

  const handleDelete = async (id, collName) => {
    const docRef = doc(db, collName, id);
    await deleteDoc(docRef);
    dispatchAppoiments({ type: "DELETE_ITEM", payload: id });
    toast.success("Piece delete it Successfully....");
  };

  useEffect(() => {
    setIsCancelled(false);
    return () => setIsCancelled(true);
  }, []);

  return { handleAdd, handleUpdate, handleDelete, isPending };
};
