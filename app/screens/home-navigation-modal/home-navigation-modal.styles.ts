import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    backgroundColor: colors.palette.black28,
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    height: '50%',
    width: '100%',
    justifyContent: 'space-between'
  } as ViewStyle,

  ContentWrapper: {
    height: '50%',
    width: '100%',
    justifyContent: 'space-between'
  } as ViewStyle,

  Text: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  } as TextStyle,

  ActiveText: {
    color: colors.palette.yellow00,
  } as TextStyle,

  CrossIconStyle: {
    bottom: 100,
    position: 'absolute',
    alignSelf: 'center',
    padding: 16,
  },

  contentWrapper: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  }

})
