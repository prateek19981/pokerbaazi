import Geolocation from 'react-native-geolocation-service'
import Geocoder from 'react-native-geocoding'

import { AndroidUtils } from './device-native-utils.android'
import { Device } from '@baazi-games/rn-utils-device'
import { Sentry } from '../services/sentry'
import { Logger } from '@baazi-games/rn-services-logger'

interface LocationParams {
  latitude: number,
  longitude: number,
  hasPermission: boolean
}

const hasIOSPermission = async () => {
  const iOSPermission = await Geolocation.requestAuthorization('whenInUse')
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

const getGeoCoordinates = async () : Promise<LocationParams> => {
  const latLong: LocationParams = {
    latitude: 0,
    longitude: 0,
    hasPermission: false
  }
  try {
    const hasPermission = Device.isIOS ? await hasIOSPermission() : await hasAndroidPermission()
    if (hasPermission) {
      latLong.hasPermission = true
      return new Promise ((resolve) => {
        Geolocation.getCurrentPosition(
          (position) => {
            latLong.latitude = position.coords.latitude
            latLong.longitude = position.coords.longitude
            return resolve(latLong)
          },
          (error) => {
            Logger.log(error)
            return resolve(latLong)
          },
          {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 10000
          }
        )
      })
    }
  } catch (error) {
    Sentry.log(`Error in fetching location: ${error}`)
  }
  return latLong
}

const geoCodePosition = async (lat, long) => {
  Geocoder.init('AIzaSyCTMep1Vwy3A8BW903fpW7xmVhtRf-vddQ')
  Geocoder.from(lat, long)
    .then(json => { (
      Logger.log(json.results[1])
    ) })
    .catch(error => { (
      Logger.log(error)
    ) })
}

export const AppGeoLocation = {
  getGeoCoordinates,
  geoCodePosition,
}
