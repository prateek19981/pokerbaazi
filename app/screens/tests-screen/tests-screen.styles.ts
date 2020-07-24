import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {color} from '../../theme'

export default StyleSheet.create({

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.palette.white,
  } as ViewStyle,

  Version: {
    marginTop: 24,
  } as TextStyle,

  Button: {
    width: 80,
  } as ViewStyle,

  Lottie: {
    width: 130,
    height: 130,
  } as ViewStyle,

})
