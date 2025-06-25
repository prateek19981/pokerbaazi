import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  Background: {
    height: 127,
    width: 277,
    overflow: 'hidden'
  },

  MainContainer: {
    flexDirection: 'row',
    height: '100%'
  } as ViewStyle,

  NotchGap: {
    width: 14
  } as ViewStyle,

  ContentContainer: {
    width: 277 - 14,
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderContainer: {
    paddingTop: 4,
    flex: 0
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
    height: 20,
    marginTop: 30
  } as ViewStyle,

  Amount: {
    fontSize: 20,
    fontFamily: fonts.bold,
    fontWeight: '800',
    color: colors.palette.redF27,
    letterSpacing: 0.03,
    marginLeft: 8,
    alignSelf: 'center',
    lineHeight: 20
  } as TextStyle,

  RewardText: {
    fontSize: 16,
    letterSpacing: 0.024,
    fontFamily: fonts.medium,
    color: colors.palette.greyD3D,
    lineHeight: 16,
    alignSelf: 'center'
  } as TextStyle,

  Button: {
    width: 91
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  BottomContainer: {
    height: 32,
    flex: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black111,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    margin: 2
  } as ViewStyle,

  CreditText: {
    fontSize: 10,
    color: colors.palette.greyF2,
    letterSpacing: 0.015
  } as TextStyle
})
