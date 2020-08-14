import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center'
  } as ViewStyle,

  ContentContainer: {
    height: '50%',
    justifyContent: 'space-between'
  } as ViewStyle,

  Text: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  ActiveText: {
    fontSize: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  CrossIconStyle: {
    bottom: 50,
    position: 'absolute',
    alignSelf: 'center',
  },

})
