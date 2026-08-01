import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUTP5PWB1Iaz800aiJlT641KzW-35p0oI",
  authDomain: "desiderata-3fecf.firebaseapp.com",
  projectId: "desiderata-3fecf",
  storageBucket: "desiderata-3fecf.firebasestorage.app",
  messagingSenderId: "493125722362",
  appId: "1:493125722362:web:69c6f1e29942220dffa943",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.languageCode = "pl";
export const db = getFirestore(app);

const local = ["localhost", "127.0.0.1"].includes(location.hostname);
if (local) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8081);
}
