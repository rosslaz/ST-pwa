importScripts('https://www.gstatic.com/firebasejs/8.9.0/firebase-app.js')
importScripts('https://www.gstatic.com/firebasejs/8.9.0/firebase-messaging.js')

var firebaseConfig = {
  apiKey: 'AIzaSyB6Ms0GKeyJY8vqwSG2TRnDSJ608MS9Fk8',
  authDomain: 'diary-50e12.firebaseapp.com',
  projectId: 'diary-50e12',
  storageBucket: 'diary-50e12.appspot.com',
  messagingSenderId: '533332343667',
  appId: '1:533332343667:web:fd4fa05c4cd57b128a2306',
  measurementId: 'G-YGEDXL6WFD'
}

const app = firebase.initializeApp(firebaseConfig)
app.messaging().getToken({ vapidKey: 'BLlbprJd0EvcH06NuCO-Mu1Tt49tSDvrP_1TAC9IPGJa0XEKaIOXoeBznlH7qiVU5_7UN7TWzFLQ9ju60FesIAM' })
      .then(currentToken => {
        console.log('SW FCM Token: ' + currentToken)
      })