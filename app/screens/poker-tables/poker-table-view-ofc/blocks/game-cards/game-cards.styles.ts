import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const BEZEL_WIDTH = 3

export const LARGER_CARD_SIZE = {
  width: 45 * Device.tableScale,
  height: 63 * Device.tableScale,
  margin: 2 * Device.tableScale,
}

export const SMALLER_CARD_SIZE = {
  width: 30 * Device.tableScale,
  height: 42 * Device.tableScale,
  margin: 1.5 * Device.tableScale,
}

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: colors.palette.black25
  } as ViewStyle,

  ContainerLarge: {
    width: 50 * Device.tableScale,
    height: 70 * Device.tableScale,
    borderRadius: 5.0 * Device.tableScale,
    margin: 2.5 * Device.tableScale,
  },

  ContainerLarger: {
    width: LARGER_CARD_SIZE.width,
    height: LARGER_CARD_SIZE.height,
    borderRadius: 4.5 * Device.tableScale,
    margin: LARGER_CARD_SIZE.margin,
  },

  ContainerDefault: {
    width: 35 * Device.tableScale,
    height: 49 * Device.tableScale,
    borderRadius: 3.5 * Device.tableScale,
    margin: 1.75 * Device.tableScale,
  },

  ContainerSmaller: {
    width: SMALLER_CARD_SIZE.width,
    height: SMALLER_CARD_SIZE.height,
    borderRadius: 3.0 * Device.tableScale,
    margin: SMALLER_CARD_SIZE.margin,
  },

  ContainerSmall: {
    width: 25 * Device.tableScale,
    height: 35 * Device.tableScale,
    borderRadius: 2.5 * Device.tableScale,
    margin: 1.25 * Device.tableScale,
  },

  CardSide: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    // Used in flip animation
    backfaceVisibility: 'hidden',

    // Shadow
    shadowColor: colors.palette.black,
    shadowOffset: { width: 1, height: 0 },
    shadowRadius: 6,
    shadowOpacity: 0.5,
    elevation: 10,
  },

  Shade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderColor: colors.palette.black00,
    backgroundColor: colors.palette.black00,
  },

  Bezel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderWidth: BEZEL_WIDTH * Device.tableScale,
    borderColor: colors.palette.orange20,
    backgroundColor: colors.transparent,
  },

  Backer: {
    width: '100%',
    height: '100%',
  },

})
