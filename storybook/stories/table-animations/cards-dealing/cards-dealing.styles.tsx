import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

const scale = 1

export const userCoordenates = (seatIndex) => {
  let coordinates
  switch (seatIndex) {
    case 0:
      coordinates = { x: 122, y: 135 }
      break
    case 8:
      coordinates = { x: 119, y: 134 }
      break
    case 1:
      coordinates = { x: -27, y: 210 }
      break
    case 9:
      coordinates = { x: -30, y: 209 }
      break
    case 2:
      coordinates = { x: -118, y: 135 }
      break
    case 10:
      coordinates = { x: -121, y: 134 }
      break
    case 3:
      coordinates = { x: -118, y: 10 }
      break
    case 11:
      coordinates = { x: -121, y: 9 }
      break
    case 4:
      coordinates = { x: -118, y: -148 }
      break
    case 12:
      coordinates = { x: -121, y: -149 }
      break
    case 5:
      coordinates = { x: 30, y: -253 }
      break
    case 13:
      coordinates = { x: 27, y: -254 }
      break
    case 6:
      coordinates = { x: 122, y: -148 }
      break
    case 14:
      coordinates = { x: 119, y: -149 }
      break
    case 7:
      coordinates = { x: 122, y: 10 }
      break
    case 15:
      coordinates = { x: 119, y: 9 }
      break
    default:
      coordinates = { x: 100, y: 100 }
      break
  }
  return { ...coordinates }
}

export const styles = StyleSheet.create({
  CardDealingAvatar: {
    position: 'absolute',
    backgroundColor: colors.palette.redAE,
    borderColor: colors.palette.white,
    borderRadius: 2 * scale,
    borderWidth: 1 * scale,
    height: 20 * scale,
    width: 14 * scale,
  },
  buttonStyle: {
    marginTop: 5,
  }
})
