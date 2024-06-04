import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  Background: {
    height: 127,
    width: 277,
    overflow: 'hidden',
  } as ViewStyle,

  MainContainer: {
    flexDirection: 'row',
    height: '100%',
  } as ViewStyle,

  NotchGap: {
    width: 14,
  } as ViewStyle,

  ContentContainer: {
    width: 277 - 14,
    justifyContent: 'space-between',
  } as ViewStyle,

  HeaderContainer: {
    paddingTop: 4,
  } as ViewStyle,

  Header: {
    color: colors.palette.redF27,
    fontFamily: fonts.semibold,
    alignSelf: 'center',
    fontSize: 12
  } as TextStyle,

  CrossIcon: {
    position: 'absolute',
    right: 8,
    top: 22,
    zIndex: 1
  } as ViewStyle,

  RewardContainer: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10
  } as ViewStyle,

  Amount: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.redF27,
    letterSpacing: 0.027,
    lineHeight: 19
  } as TextStyle,

  RewardText: {
    fontSize: 12,
    letterSpacing: 0.018,
    color: colors.palette.greyD3D,
    lineHeight: 15,
    marginTop: 5
  } as TextStyle,

  Button: {
    backgroundColor: colors.palette.green0F,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: 91,
    height: 26,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  BottomContainer: {
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black111,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    margin: 2,
  } as ViewStyle,

  CreditText: {
    fontSize: 10,
    color: colors.palette.greyF2,
    letterSpacing: 0.015
  } as TextStyle
})
