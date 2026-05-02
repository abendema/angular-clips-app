import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InputComponent } from '../../shared/input/input.component';
import { AlertComponent } from '../../shared/alert/alert.component';
import { Auth, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, collection, addDoc, serverTimestamp } from '@angular/fire/firestore';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule, InputComponent, AlertComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  // =============================================
  // DEPENDENCIES (Injected Services / Utilities)
  // =============================================
  fb = inject(FormBuilder);
  #auth = inject(Auth);
  #firestore = inject(Firestore);

  // =============================================
  //  FORM SETUP
  // =============================================
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    age: [18, [Validators.required, Validators.min(18), Validators.max(120)]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/),
      ],
    ],
    confirmPassword: ['', [Validators.required]],
    phoneNumber: ['', [Validators.required, Validators.minLength(13), Validators.maxLength(13)]],
  });

  // =============================================
  // UI STATE (Signals)
  // =============================================
  showAlert = signal(false);
  alertMsg = signal('Please wait! Your account is being created.');
  alertColor = signal('blue');
  inSubmission = signal(false);

  // =============================================
  // REGISTER FLOW: AUTH + PROFILE CREATION
  // =============================================
  async register() {
    this.startSubmission();

    const { name, email, age, phoneNumber, password } = this.form.getRawValue();

    try {
      const userCred = await this.createUser(email, password);

      await this.createUserDocument(userCred.user.uid, {
        name,
        email,
        age,
        phoneNumber,
      });

      console.log(userCred); // to debug only
    } catch (error: any) {
      this.handleError(error);
      return;
    }

    this.handleSuccess();
  }

  // =============================================
  // UI STATE: START SUBMISSION (LOADING)
  // =============================================
  private startSubmission() {
    this.showAlert.set(true);
    this.alertMsg.set('Creating your account...');
    this.alertColor.set('blue');
    this.inSubmission.set(true);
  }

  // =============================================
  // AUTH: CREATE USER WITH EMAIL & PASSWORD
  // =============================================
  private createUser(email: string, password: string) {
    return createUserWithEmailAndPassword(this.#auth, email, password);
  }

  // =============================================
  // FIRESTORE: CREATE USER PROFILE DOCUMENT
  // =============================================
  private createUserDocument(uid: string, data: any) {
    return addDoc(collection(this.#firestore, 'users'), {
      uid,
      ...data,
      createdAt: serverTimestamp(),
    });
  }

  // =============================================
  // ERROR HANDLING: FIREBASE AUTH & FIRESTORE ERRORS
  // =============================================
  private handleError(error: any) {
    console.log(error); // to debug only

    switch (error.code) {
      // AUTH ERRORS
      case 'auth/email-already-in-use':
        this.alertMsg.set('This email is already in use.');
        break;

      case 'auth/invalid-email':
        this.alertMsg.set('Invalid email format.');
        break;

      case 'auth/weak-password':
        this.alertMsg.set('Password should be at least 6 characters.');
        break;

      case 'auth/network-request-failed':
        this.alertMsg.set('Network error. Check your connection.');
        break;

      // FIRESTORE ERRORS
      case 'permission-denied':
        this.alertMsg.set('You do not have permission to perform this action.');
        break;

      case 'unavailable':
        this.alertMsg.set('Firestore service is temporarily unavailable.');
        break;

      default:
        this.alertMsg.set('An unexpected error occurred. Please try again.');
    }

    this.alertColor.set('red');
    this.inSubmission.set(false);
  }

  // =============================================
  // SUCCESS STATE: USER CREATED
  // =============================================
  private handleSuccess() {
    this.alertMsg.set('Success! Your account has been created.');
    this.alertColor.set('green');
    // this.form.reset();
    this.inSubmission.set(false);
  }
}
