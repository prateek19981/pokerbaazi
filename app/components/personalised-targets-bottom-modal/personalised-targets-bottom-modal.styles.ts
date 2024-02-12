import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from "@theme"
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  ContainerBackground: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  HandleIndicatorStyle: {
    display: 'none'
  } as ViewStyle,

  Backdrop: {
    width: Device.screenWidth,
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.palette.white,
    borderTopStartRadius: 20,
    borderTopEndRadius: 20,
    paddingBottom: 80
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.blueF4,
    borderTopRightRadius: 32,
    borderTopLeftRadius: 32,
    justifyContent: 'flex-end',
    paddingBottom: 50
  } as ViewStyle,

  HeaderImage: {
    height: Device.screenWidth * 158 / 362,
    width: Device.screenWidth,
  } as ImageStyle,

  HandleBar: {
    height: 3,
    width: 52,
    backgroundColor: colors.palette.white,
    position: 'absolute',
    top: 10,
    alignSelf: 'center',
    borderRadius: 2,
  } as ViewStyle,

  DescriptionText: {
    color: colors.palette.grey373,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  HighlightedText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.redA80
  } as TextStyle,

  ButtonBackground: {
    width: Device.screenWidth - 20,
    alignSelf: 'center',
    marginTop: 20,
    padding: 15,
    backgroundColor: colors.palette.blue67,
    borderRadius: 4
  } as ViewStyle,

  ButtonText: {
    fontSize: 18,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  TargetListContainer: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    top: -30
  } as ViewStyle,

  TournamentContainer: {
    backgroundColor: colors.palette.purple512,
    borderColor: colors.palette.pinkFFA,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PrizeViewContainer: {
    backgroundColor: colors.palette.black46,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  PrizeViewTextContainer: {
    flex: null
  } as TextStyle,

  PrizeViewText: {
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  PrizeText: {
    marginTop: 20,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.blue67,
    marginBottom: 12
  } as TextStyle,

  ExpiryContainer: {
    backgroundColor: colors.palette.greyE9E,
    paddingVertical: 10,
    marginVertical: 10,
    width: Device.screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ScrollContainer: {
    width: Device.screenWidth - 48,
    paddingHorizontal: 24,
  } as ViewStyle,

  PrizeViewImage: {
    height: 24,
    width: 24,
  } as ImageStyle,

})
