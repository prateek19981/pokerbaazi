import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const BEZEL_WIDTH = 1.5

export const cardWidth = 34 * Device.tableScale
export const percentageWidth = 38 * Device.tableScale

export const styles = StyleSheet.create({

  wrap: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },

  Container: {
    position: 'absolute',
  },

  ContainerLarge: {
    width: 50 * Device.tableScale,
    height: 70 * Device.tableScale,
    borderRadius: 5.0 * Device.tableScale,
    margin: 2.5 * Device.tableScale,
  },

  ContainerLarger: {
    width: 45 * Device.tableScale,
    height: 63 * Device.tableScale,
    borderRadius: 4.5 * Device.tableScale,
    margin: 2.25 * Device.tableScale,
  },

  ContainerDefault: {
    width: 35 * Device.tableScale,
    height: 49 * Device.tableScale,
    borderRadius: 3.5 * Device.tableScale,
    margin: 1.75 * Device.tableScale,
  },

  ContainerSmaller: {
    width: 30 * Device.tableScale,
    height: 42 * Device.tableScale,
    borderRadius: 3.0 * Device.tableScale,
    margin: 1.5 * Device.tableScale,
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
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
    overflow: 'hidden',
  },

  Highlight: {
    position: 'absolute',
    bottom: -2,
    left: -2
  }
})
