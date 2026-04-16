import { 
  collection, 
  addDoc,
  getDocs, 
  query, 
  orderBy, 
  where 
} from 'firebase/firestore';
import { db } from '../firebaseConfig';

export const getContactos = async (soloConEmail = false) => {
  let q;

  if (soloConEmail) {
    q = query(
      collection(db, 'contactos'),
      where('email', '>', ''),
      orderBy('email', 'asc'),
    );
  } else {
    q = query(
      collection(db, 'contactos'),
      orderBy('nombre', 'asc')
    );
  }

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const createContacto = async (contacto) => {
  const docRef = await addDoc(collection(db, 'contactos'), {
    ...contacto,
    fechaCreacion: new Date().toISOString(),
  });

  return docRef.id;
};