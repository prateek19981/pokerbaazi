import Geolocation from 'react-native-geolocation-service'
import Geocoder from 'react-native-geocoding'
import { AndroidUtils } from './android-utils.android'
import Device from './device'

const hasIOSPermission = async () => {
  const iOSPermission = await Geolocation.requestAuthorization('whenInUse')
  console.log('iOSPermission', iOSPermission)
  switch (iOSPermission) {
    case 'denied':
      return false
    case 'disabled':
      return false
    case 'granted':
      return true
    case 'restricted':
      return false
    default:
      return false
  }
}

const hasAndroidPermission = async () => {
  return await AndroidUtils.checkPermission(AndroidUtils.FINE_LOCATION)
}

const getGeoCoordinates = async () => {
  const hasPermission = Device.isIOS ? await hasIOSPermission() : await hasAndroidPermission()
  if (hasPermission) {
    Geolocation.getCurrentPosition(
      (position) => {
        console.log('Geo position', position)
        return position
      },
      (error) => {
        console.log('Geo Error:', error.code, error.message)
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 10000 }
    )
  }
}

const geoCodePosition = async (lat, long) => {
  Geocoder.init('AIzaSyCTMep1Vwy3A8BW903fpW7xmVhtRf-vddQ')
  Geocoder.from(lat, long)
    .then(json => {
      const results = json.results[1]
      console.log(JSON.stringify(results))
    })
    .catch(error =>
      console.warn(error)
    )
}

export const AppGeoLocation = {
  getGeoCoordinates,
  geoCodePosition,
}
