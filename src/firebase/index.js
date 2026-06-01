import { initializeApp } from 'firebase/app'
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth'

// Load config via Vite env vars (VITE_ prefix) or leave blank for developer to set.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
}

let app = null
let auth = null
let googleProvider = null

function ensureFirebaseInit() {
  if (!firebaseConfig.apiKey) {
    throw new Error('Firebase not configured. Please add VITE_FIREBASE_API_KEY and other env vars to .env')
  }
  if (!app) {
    app = initializeApp(firebaseConfig)
    auth = getAuth(app)
    googleProvider = new GoogleAuthProvider()
  }
  return { app, auth, googleProvider }
}

export function signUpEmail(email, password) {
  ensureFirebaseInit()
  return createUserWithEmailAndPassword(auth, email, password)
}

export function signInEmail(email, password) {
  ensureFirebaseInit()
  return signInWithEmailAndPassword(auth, email, password)
}

export function signInGoogle() {
  ensureFirebaseInit()
  return signInWithPopup(auth, googleProvider)
}

export function signOutUser() {
  ensureFirebaseInit()
  return signOut(auth)
}

export function onAuthChange(cb) {
  ensureFirebaseInit()
  return onAuthStateChanged(auth, cb)
}

export { auth }
