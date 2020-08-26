import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const scale = 1

export const BankCoordinates = {
  x: scale,
  y: scale,
}

export const BankPosition = {
  minWidth: 64 * scale,
  transform: [{ translateX: BankCoordinates.x }, { translateY: BankCoordinates.y }],
}

export const userPositions = [
  { x: 122, y: 135 },
  { x: -27, y: 210 },
  { x: -118, y: 135 },
  { x: -118, y: 10 },
  { x: -118, y: -148 },
  { x: 30, y: -253 },
  { x: 122, y: -148 },
  { x: 122, y: 10 },
]

export const chipPositions = [
  { x: 122, y: 135 },
  { x: -27, y: 210 },
  { x: -118, y: 135 },
  { x: -118, y: 10 },
  { x: -118, y: -148 },
  { x: 30, y: -253 },
  { x: 122, y: -148 },
  { x: 122, y: 10 },
]

export const styles = StyleSheet.create({
  ChipDealingStart: {
    left: Device.windowWidth / 2 - (64 / 2) * scale,
    position: 'absolute',
    top: Device.windowHeight / 2 - (16 + 50) * scale,
  },

  Chip: {
    backgroundColor: colors.palette.black25,
    borderRadius: 32 * scale,
    flexDirection: 'row',
    height: 20 * scale,
  },

  ChipsText: {
    color: colors.palette.white,
    fontSize: 12 * scale,
    lineHeight: 19 * scale,
  },

  ChipsImage: {
    left: 2,
    top: 2,
    width: 16 * scale,
    height: 16 * scale,
    position: 'absolute',
    zIndex: 1,
  },
})
