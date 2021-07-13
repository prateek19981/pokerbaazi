import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const tinyCarousel = {
  width: Device.screenWidth - 40,
  height: 140,
  marginTop: 10,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.73,
}

export const styles = StyleSheet.create({

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
  },

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  MainCarousel: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  MainCarouselContent: {
    paddingHorizontal: (Device.screenWidth - mainCarousel.itemWidth) / 2,
  } as ViewStyle,

  Card: {
    alignSelf: 'center',
    borderRadius: 16,
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.30,
    // shadowRadius: 4.65,
    // elevation: 8,
  } as ViewStyle,

  IconAvatar: {
    height: 32,
    width: 32,
    borderColor: colors.palette.white,
    borderRadius: 16,
    borderWidth: 1.5,
  } as ViewStyle,

  TableRoundButton: {
    height: 24,
    width: 24,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

  NotificationDot: {
    position: 'absolute',
    right: 2,
    top: 2,
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  AddCashButton: {
    borderRadius: 20,
    backgroundColor: colors.palette.blue99F,
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 5,
    paddingHorizontal: 5,
    minWidth: 60
  } as ViewStyle,

  AddIconWrapper: {
    height: 14,
    width: 14,
    borderRadius: 7,
    backgroundColor:
    colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AmountText: {
    color: colors.palette.white,
    marginRight: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NudgeContainer: {
    height: 60,
    position: 'absolute',
    bottom: 0,
    width: '100%'
  } as ViewStyle,

  NudgeWrapper: {
    flex: 1,
    zIndex: 9,
    flexDirection: 'row'
  } as ViewStyle,

  CardViewGradient: {
    width: '100%',
    height: 60,
    resizeMode: "center",
    flex: 1,
    zIndex: 1,
    position: 'absolute'
  } as ViewStyle,

  RetryButtonContainer: {
    paddingHorizontal: 13,
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    marginRight: 13
  } as ViewStyle,

  RetryButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  PaymentNudgeTitle: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.black
  } as TextStyle,

  PaymentNudgeDesc: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blackD7D
  } as TextStyle,

  CloseIcon: {
    height: 16,
    width: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CenteredRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NudgeTextContainer: {
    justifyContent: 'center',
    flex: 1
  } as ViewStyle,

  NudgeImage: {
    height: 38,
    width: 35,
    marginHorizontal: 10
  } as ImageStyle
})
