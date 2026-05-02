import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import {provideAuth, getAuth} from '@angular/fire/auth'
import { provideFirestore, getFirestore } from '@angular/fire/firestore'

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyCuy4bMGqMc-3yofVfAutOwB3DpJf5HIxQ',
        authDomain: 'clips-8a91b.firebaseapp.com',
        projectId: 'clips-8a91b',
        storageBucket: 'clips-8a91b.firebasestorage.app',
        messagingSenderId: '351854354918',
        appId: '1:351854354918:web:5e7d6228ccac31a04fb627',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
