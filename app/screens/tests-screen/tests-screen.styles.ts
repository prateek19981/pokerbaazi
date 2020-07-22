import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {color} from '../../theme'

export default StyleSheet.create({

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'FiraSans-Regular',
    backgroundColor: color.palette.white,
  } as ViewStyle,

  Version: {
    marginTop: 24,
  } as TextStyle,

  Lottie: {
    width: 200,
    height: 200
  } as ViewStyle,

  Button: {
    width: 80,
  } as ViewStyle,

})
