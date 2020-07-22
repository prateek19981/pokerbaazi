import {ImageStyle, StyleSheet, ViewStyle} from 'react-native'
import {color} from '../../theme'

export default StyleSheet.create({

  Container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: color.palette.white,
  } as ViewStyle,

  Logo: {
    width: '100%',
    height: '100%',
    resizeMode: "contain",
  } as ImageStyle,

})
