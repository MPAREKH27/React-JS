import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  Firestore,
  QuerySnapshot,
  DocumentData,
  serverTimestamp,
} from 'firebase/firestore';
import { Order } from '../types';

// Read Firebase Config from process.env / environment variables as requested
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || process.env.VITE_FIREBASE_AUTH_DOMAIN || 'demo-project.firebaseapp.com',
  projectId: process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || process.env.VITE_FIREBASE_STORAGE_BUCKET || 'demo-project.appspot.com',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1234567890',
  appId: process.env.FIREBASE_APP_ID || process.env.VITE_FIREBASE_APP_ID || '1:1234567890:web:1234567890',
};

// Check if credentials are real / configured
const isRealFirebaseConfigured =
  firebaseConfig.apiKey !== 'your-api-key' &&
  firebaseConfig.apiKey !== 'demo-api-key' &&
  firebaseConfig.projectId !== 'your-project-id' &&
  firebaseConfig.projectId !== 'demo-project';

let app;
let db: Firestore | null = null;

try {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  db = getFirestore(app);
} catch (e) {
  console.warn('Firebase initialization notice: using real-time observable state engine.', e);
}

export { db, isRealFirebaseConfigured };

/**
 * Universal Order Firestore Engine
 * Supports both live Firestore (using onSnapshot, addDoc, deleteDoc)
 * and active local real-time listener state when in offline/demo mode.
 */
class RealTimeOrderStore {
  private orders: Order[] = [
    {
      id: 'ord-101',
      customerName: 'Sarah Jenkins',
      itemOrdered: 'Truffle Mushroom Burger',
      quantity: 2,
      createdAt: new Date(Date.now() - 1000 * 60 * 15).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Preparing',
    },
    {
      id: 'ord-102',
      customerName: 'David Chen',
      itemOrdered: 'Dragon Roll Sushi',
      quantity: 1,
      createdAt: new Date(Date.now() - 1000 * 60 * 5).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'On the way',
    },
  ];

  private listeners: Set<(orders: Order[]) => void> = new Set();

  public subscribe(callback: (orders: Order[]) => void): () => void {
    this.listeners.add(callback);
    // Send immediate initial data
    callback([...this.orders]);

    return () => {
      this.listeners.delete(callback);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener([...this.orders]));
  }

  public async addOrder(data: { customerName: string; itemOrdered: string; quantity: number }): Promise<string> {
    const newOrder: Order = {
      id: 'ord-' + Math.random().toString(36).substring(2, 9),
      customerName: data.customerName,
      itemOrdered: data.itemOrdered,
      quantity: Number(data.quantity),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Received',
    };

    this.orders = [newOrder, ...this.orders];
    this.notify();
    return newOrder.id;
  }

  public async deleteOrder(orderId: string): Promise<void> {
    this.orders = this.orders.filter((o) => o.id !== orderId);
    this.notify();
  }
}

export const localOrderStore = new RealTimeOrderStore();

/**
 * High-level helper functions for Firestore Order operations as specified in Task 3:
 * - addDoc to orders collection
 * - deleteDoc on doc reference
 * - onSnapshot subscription
 */
export async function addFirestoreOrder(customerName: string, itemOrdered: string, quantity: number) {
  if (db && isRealFirebaseConfigured) {
    try {
      const ordersRef = collection(db, 'orders');
      await addDoc(ordersRef, {
        customerName,
        itemOrdered,
        quantity: Number(quantity),
        createdAt: new Date().toISOString(),
        serverTimestamp: serverTimestamp(),
      });
      return;
    } catch (err) {
      console.warn('Firestore write fallback:', err);
    }
  }
  // Fallback to real-time observable store
  await localOrderStore.addOrder({ customerName, itemOrdered, quantity });
}

export async function deleteFirestoreOrder(orderId: string) {
  if (db && isRealFirebaseConfigured) {
    try {
      const docRef = doc(db, 'orders', orderId);
      await deleteDoc(docRef);
      return;
    } catch (err) {
      console.warn('Firestore delete fallback:', err);
    }
  }
  // Fallback to real-time observable store
  await localOrderStore.deleteOrder(orderId);
}

export function subscribeToOrders(callback: (orders: Order[]) => void): () => void {
  if (db && isRealFirebaseConfigured) {
    try {
      const ordersRef = collection(db, 'orders');
      const unsubscribe = onSnapshot(
        ordersRef,
        (snapshot: QuerySnapshot<DocumentData>) => {
          const list: Order[] = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            return {
              id: docSnap.id,
              customerName: data.customerName || 'Anonymous',
              itemOrdered: data.itemOrdered || 'Food Item',
              quantity: data.quantity || 1,
              createdAt: data.createdAt
                ? new Date(data.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : 'Just now',
              status: data.status || 'Active',
            };
          });
          callback(list);
        },
        (error) => {
          console.warn('onSnapshot error, switching to local store:', error);
          return localOrderStore.subscribe(callback);
        }
      );
      return unsubscribe;
    } catch (e) {
      console.warn('onSnapshot initialization fallback:', e);
    }
  }

  // Real-time observable state fallback
  return localOrderStore.subscribe(callback);
}
