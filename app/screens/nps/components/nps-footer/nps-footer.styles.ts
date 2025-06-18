import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.palette.white008,
    marginHorizontal: 16,
    justifyContent: 'center',
    marginBottom: 40,
    height: 48,
    borderRadius: 8,
    paddingLeft: 8,
    paddingRight: 20
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  HeaderInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  IconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.palette.white008,
    marginRight: 8
  } as ViewStyle,

  TermsConditionsIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  Title: {
    fontSize: 14,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  TitleCont: {
    fontFamily: fonts.medium
  } as TextStyle,

  HeaderArrow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    borderRadius: 24,
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  SubTitle: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle
})
