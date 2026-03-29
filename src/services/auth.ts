import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  User 
} from 'firebase/auth';
import { auth } from './firebase';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export class AuthService {
  // Convert Firebase User to our AuthUser interface
  private static mapUser(user: User): AuthUser {
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
    };
  }

  // Sign in with email and password
  static async login(email: string, password: string): Promise<AuthUser> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return this.mapUser(userCredential.user);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(this.getErrorMessage(error.message));
      }
      throw new Error('An unexpected error occurred');
    }
  }

  // Create new user with email and password
  static async register(email: string, password: string): Promise<AuthUser> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return this.mapUser(userCredential.user);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(this.getErrorMessage(error.message));
      }
      throw new Error('An unexpected error occurred');
    }
  }

  // Sign out current user
  static async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(this.getErrorMessage(error.message));
      }
      throw new Error('An unexpected error occurred');
    }
  }

  // Get current user
  static getCurrentUser(): User | null {
    return auth.currentUser;
  }

  // Convert Firebase error codes to user-friendly messages
  private static getErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No account found with this email address';
      case 'auth/wrong-password':
        return 'Incorrect password';
      case 'auth/email-already-in-use':
        return 'An account already exists with this email address';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters';
      case 'auth/invalid-email':
        return 'Invalid email address';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later';
      default:
        return 'Authentication failed. Please try again';
    }
  }
}