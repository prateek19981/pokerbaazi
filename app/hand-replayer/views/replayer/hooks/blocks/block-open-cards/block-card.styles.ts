import { StyleSheet } from 'react-native'
import { colors } from '../../../../../theme'
import { Device } from '../../../../../utils'

const CARD_WIDTH = 34
const CARD_HEIGHT = 48
const LARGE_CARD_RATIO = 2.7 * Device.tableScale
const SMALL_CARD_RATIO = 2 * Device.tableScale

export const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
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
    width: CARD_WIDTH * LARGE_CARD_RATIO,
    height: CARD_HEIGHT * LARGE_CARD_RATIO,
  },

  ContainerSmall: {
    width: CARD_WIDTH * SMALL_CARD_RATIO,
    height: CARD_HEIGHT * SMALL_CARD_RATIO,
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
})
