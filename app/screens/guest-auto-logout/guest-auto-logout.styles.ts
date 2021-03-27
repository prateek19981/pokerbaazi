import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey97,
    textAlign: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  } as TextStyle,

  ErrorDetailSupport: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey97,
    textAlign: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
  } as TextStyle,

  ErrorTitle: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.palette.whiteFF,
    lineHeight: 80,
    textAlign: 'center',
    justifyContent: 'center',
  } as TextStyle,

  TryAgain: {
    color: colors.palette.whiteFF,
    textDecorationLine: 'underline',
  } as TextStyle,

  LogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  PokerBaaziImage: {
    height: 70,
    width: 70,
    marginHorizontal: 10,
  } as ImageStyle,

  Wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  TableTopButtons: {
    paddingTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 40,
    paddingVertical: 40,
  } as ViewStyle,

  Button: {
    flex: 1,
    height: 40,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.green4E,
    marginHorizontal: 20,
  },

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,
})
