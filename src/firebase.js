import firebase from 'firebase/app'
import 'firebase/firebase-messaging'

var firebaseConfig = {
  apiKey: 'AIzaSyB6Ms0GKeyJY8vqwSG2TRnDSJ608MS9Fk8',
  authDomain: 'diary-50e12.firebaseapp.com',
  projectId: 'diary-50e12',
  storageBucket: 'diary-50e12.appspot.com',
  messagingSenderId: '533332343667',
  appId: '1:533332343667:web:fd4fa05c4cd57b128a2306',
  measurementId: 'G-YGEDXL6WFD'
}

firebase.initializeApp(firebaseConfig)

export default firebase.messaging()
