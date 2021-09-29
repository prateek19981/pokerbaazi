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
    marginBottom: 20,
    height: tinyCarousel.height,
    marginTop: tinyCarousel.marginTop,
    width: tinyCarousel.width,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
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
    backgroundColor: colors.palette.white,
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
    height: 56,
    position: 'absolute',
    bottom: 2,
    width: '100%',
    backgroundColor: colors.palette.white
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
    paddingHorizontal: 4,
    paddingVertical: 6,
    marginRight: 8
  } as ViewStyle,

  RetryButtonText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.blue67
  } as TextStyle,

  PaymentNudgeTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyD4D,
    marginBottom: 2
  } as TextStyle,

  PaymentNudgeDesc: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey
  } as TextStyle,

  CloseIcon: {
    height: 20,
    width: 20,
    backgroundColor: colors.palette.white,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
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
    height: 24,
    width: 24,
    marginHorizontal: 15
  } as ImageStyle,

  BlankView: {
    marginLeft: 12
  } as ViewStyle,

  ListContentContainer: {
    paddingBottom: 10
  } as ViewStyle,

  ScrollView: {
    marginHorizontal: 12
  } as ViewStyle,

  PromotionalCard: {
    marginHorizontal: 18,
    marginTop: 34,
    marginBottom: 29
  } as ViewStyle,

  QuizTile: {
    marginHorizontal: 6,
    borderRadius: 10
  } as ViewStyle

})
