import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../theme'

export default StyleSheet.create({

  Container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  Logo: {
    width: '100%',
    height: '100%',
    resizeMode: "contain",
  } as ImageStyle,

})
