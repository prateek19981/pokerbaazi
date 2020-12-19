import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    flex: 1,
    marginTop: 240,
    alignItems: 'center',
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 25,
  } as ViewStyle,

  HeaderLabel: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginLeft: 9,
  } as TextStyle,

  Message: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    marginHorizontal: 14,
  } as TextStyle,

  MessageContainer: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HeaderLabelContainer: {
    flex: 0.9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CrossIconContainer: {
    flex: 0.1,
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginRight: 4,
    display: 'none'
  } as ViewStyle

})
