import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.headerColor
  } as ViewStyle,

  Header: {
    paddingLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  PineAppleBackground: {
    width: 220,
    height: 190,
    overflow: 'hidden'
  } as ViewStyle,
  PineApple: {
    position: 'absolute',
    width: 280,
    height: 310,
    left: 0,
    top: -60,
    bottom: -60
  } as ImageStyle,

  CardItem: {
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.grey06,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 4
  } as ViewStyle,

  DateText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    color: colors.palette.grey909
  } as TextStyle,

  CoinEarned: {
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 4,
    fontFamily: fonts.semibold,
    color: colors.palette.yellowAE7
  } as TextStyle,

  CardItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16
  } as ViewStyle,

  DividerContainer: {
    overflow: 'hidden',
    height: 2,
    marginVertical: 3
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 1.5,
    margin: -1,
    marginBottom: 0,
    borderColor: colors.palette.greyBEB
  } as ViewStyle,

  RowView: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  GameBlindsIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  GameBlinds: {
    color: colors.palette.black212,
    fontSize: 10,
    marginLeft: 4,
    marginRight: 8
  } as ViewStyle,

  TitleText: {
    fontSize: 32,
    lineHeight: 21,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    paddingTop: 16,
    paddingBottom: 8
  } as TextStyle,

  SubText: {
    fontSize: 10,
    lineHeight: 14,
    color: colors.palette.grayBE
  } as TextStyle,

  WhatAreCoin: {
    fontSize: 9,
    lineHeight: 14,
    color: colors.palette.white,
    textDecorationLine: 'underline',
    paddingTop: 16
  } as TextStyle,

  InnerContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  } as ViewStyle,

  ModalIconStyle: {
    marginRight: 8
  } as ImageStyle,

  ErrorDetail: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    justifyContent: 'center'
  } as TextStyle,

  EmptyView: {
    height: 60,
    width: 60,
    marginVertical: 6
  },

  ErrorContainer: {
    flex: 1,
    paddingTop: 150,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100
  } as ViewStyle,

  ErrorInfo: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    justifyContent: 'center'
  } as TextStyle,

  ListHeader: {
    fontSize: 14,
    letterSpacing: 0.02,
    fontFamily: fonts.semibold,
    color: colors.palette.grey373,
    marginTop: 24,
    marginBottom: 1,
    marginHorizontal: 16
  } as TextStyle,

  ListFooter: {
    height: 44
  } as ViewStyle
}))
