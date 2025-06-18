import { checkLocationPermission } from './permission-generic'
import Geolocation from '@react-native-community/geolocation'

export const checkLocationAndGetLatLong = (): Promise<{ latitude: number; longitude: number; permissionBlocked: boolean } | null> =>
  new Promise((resolve) => {
    try {
      const granted = () => {
        Geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords
            resolve({ latitude, longitude, permissionBlocked: false })
          },
          (error) => {
            resolve({ latitude: 0, longitude: 0, permissionBlocked: false })
          },
          { enableHighAccuracy: false, timeout: 10000 }
        )
      }

      const blocked = () => {
        resolve({ latitude: 0, longitude: 0, permissionBlocked: true })
      }

      checkLocationPermission(granted, blocked)
    } catch (error) {
      resolve({ latitude: 0, longitude: 0, permissionBlocked: false })
    }
  })
