import { StyleSheet, ViewStyle } from 'react-native'
import { colors, cardAspectRatio } from '@theme'
import { Device } from '@utils'

// noinspection PointlessArithmeticExpressionJS
export const styles = StyleSheet.create({
  Container: {
    overflow: 'hidden',
    width: 58 * Device.tableScale,
    borderRadius: 3 * Device.tableScale,
    borderWidth: 0 * Device.tableScale,
    borderColor: colors.palette.white,
    aspectRatio: cardAspectRatio,
    // backgroundColor: colors.palette.white,
  } as ViewStyle,

  Dim: {
    position: 'absolute',
    borderColor: colors.palette.black00,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  Highlight: {
    position: 'absolute',
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.orange20,
    backgroundColor: colors.transparent,
  },

  Image: {
    width: '100%',
    height: '100%',
  }

})
