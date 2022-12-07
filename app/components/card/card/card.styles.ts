import { PixelRatio, StyleSheet } from 'react-native'
import { CardDimensions } from '../utis/constants'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  card: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    height: CardDimensions.height,
    width: CardDimensions.width,
    backgroundColor: colors.palette.greyFA,
    borderColor: colors.palette.greyEE,
    borderWidth: PixelRatio.roundToNearestPixel(1.5),
    borderRadius: 8,
    position: "absolute",
    shadowColor: colors.palette.greyCC,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 7,

    elevation: 5,
  },
})
