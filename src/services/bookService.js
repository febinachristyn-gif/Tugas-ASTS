import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs,
  getDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';

export const bookAPI = {
    // GET semua buku
    getBooks: async () => {
        const booksRef = collection(db, 'books');
        const snapshot = await getDocs(booksRef);
        
        const books = [];
        snapshot.forEach((doc) => {
            books.push({ id: doc.id, ...doc.data() });
        });
        
        return { data: books }; // Format mirip axios response
    },
    
    // CREATE buku baru
    createBook: async (bookData) => {
        const booksRef = collection(db, 'books');
        const newBook = {
            ...bookData,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        
        const docRef = await addDoc(booksRef, newBook);
        return { data: { id: docRef.id, ...newBook } };
    },
    
    // UPDATE buku
    updateBook: async (id, bookData) => {
        const bookRef = doc(db, 'books', id);
        const updatedData = {
            ...bookData,
            updatedAt: serverTimestamp()
        };
        
        await updateDoc(bookRef, updatedData);
        return { data: { id, ...updatedData } };
    },
    
    // DELETE buku
    deleteBook: async (id) => {
        const bookRef = doc(db, 'books', id);
        await deleteDoc(bookRef);
        return { data: id };
    }
};