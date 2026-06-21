import { DAuth } from "./auth.js";
import { DData } from "./db.js";
DAuth.init();
window.DAuth = DAuth;
window.DData = DData;
window.dispatchEvent(new Event("firebase-ready"));
