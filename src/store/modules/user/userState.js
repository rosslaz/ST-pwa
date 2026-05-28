export default {
  currentUser: {
    id: '',
    display_name: '',
    first_name: '',
    last_name: '',
    email: '',
    avatar: {
      url: ''
    },
    vendors: [],
    unread_messages: 0,
    vendor: {},
    friends: [],
    contact_email: 0,
    contact_sms: 0,
    domestic_shipping_city: null,
    domestic_shipping_state: null
  },
  currentVendor: {},
  currentLocation: {
    accuracy: '',
    altitude: '',
    altitudeAccuracy: '',
    lat: '',
    lng: ''
  },
  fcmToken: '',
  updating: false
}
