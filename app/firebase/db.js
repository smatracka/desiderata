import {
  collection, addDoc, getDocs, getDoc, doc, setDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "./config.js";

const rows = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));
const uid = () => auth.currentUser?.uid;
const dn = () => auth.currentUser?.displayName || "Użytkownik";

export const DData = {
  // events
  async listEvents() { return rows(await getDocs(query(collection(db, "events"), orderBy("startsAt")))); },
  async createEvent(d) { return (await addDoc(collection(db, "events"), { ...d, createdAt: serverTimestamp() })).id; },
  updateEvent(id, d) { return updateDoc(doc(db, "events", id), d); },
  deleteEvent(id) { return deleteDoc(doc(db, "events", id)); },
  // signups
  signUp(eventId) { return setDoc(doc(db, "signups", `${eventId}_${uid()}`), { uid: uid(), eventId, displayName: dn(), createdAt: serverTimestamp() }); },
  cancelSignup(id) { return deleteDoc(doc(db, "signups", id)); },
  async mySignups() { return rows(await getDocs(query(collection(db, "signups"), where("uid", "==", uid())))); },
  async allSignups() { return rows(await getDocs(query(collection(db, "signups"), orderBy("createdAt", "desc")))); },
  // books
  async listBooks() { return rows(await getDocs(collection(db, "books"))); },
  async createBook(d) { return (await addDoc(collection(db, "books"), { status: "available", ...d })).id; },
  updateBook(id, d) { return updateDoc(doc(db, "books", id), d); },
  deleteBook(id) { return deleteDoc(doc(db, "books", id)); },
  // news
  async listNews() { return rows(await getDocs(query(collection(db, "news"), orderBy("date", "desc")))); },
  async createNews(d) { return (await addDoc(collection(db, "news"), { ...d, createdAt: serverTimestamp() })).id; },
  updateNews(id, d) { return updateDoc(doc(db, "news", id), d); },
  deleteNews(id) { return deleteDoc(doc(db, "news", id)); },
  // reservations
  reserveBook(bookId) { return addDoc(collection(db, "reservations"), { uid: uid(), bookId, status: "pending", createdAt: serverTimestamp() }); },
  cancelReservation(id) { return deleteDoc(doc(db, "reservations", id)); },
  async myReservations() { return rows(await getDocs(query(collection(db, "reservations"), where("uid", "==", uid())))); },
  async allReservations() { return rows(await getDocs(query(collection(db, "reservations"), orderBy("createdAt", "desc")))); },
  setReservationStatus(id, status) { return updateDoc(doc(db, "reservations", id), { status, updatedAt: serverTimestamp() }); },
};
