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
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
  } as ViewStyle,

  BackgroundImage: {
    ...StyleSheet.absoluteFillObject,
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

  ListContentContainer: {
    paddingBottom: 10
  } as ViewStyle,

  ListItemSeparator: {
    marginBottom: 34
  } as ViewStyle,

  ScrollView: {
    marginHorizontal: 12
  } as ViewStyle,

  FeedsCard: {
    paddingBottom: 20
  } as ViewStyle,

  PromotionalCard: {
    marginHorizontal: 18,
  } as ViewStyle,

  QuizTile: {
    marginHorizontal: 6,
    borderRadius: 10
  } as ViewStyle,

  /*
  styling for popup
  */

  AlertIconContainer: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
  } as ViewStyle,

  AlertInfoContainer: {
    marginTop: 38,
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16,
  } as ViewStyle,

  InfoContainer: {
    alignItems: 'center',
    marginTop: 52,
    marginBottom: 23,
    marginHorizontal: 24,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between',
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 19,
    textAlign: 'center',
  } as TextStyle,

  InfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 29,
    marginHorizontal: 16,
    textAlign: 'center',
  } as TextStyle,

  NoteText: {
    fontFamily: fonts.regular,
    color: colors.palette.redC6B,
    fontSize: 10,
    lineHeight: 13,
    marginBottom: 11,
    textAlign: 'center',
  } as TextStyle,

  ButtonWrapper: {
    flexDirection: 'row',
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  TinyCarouselViewContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 30,
    marginTop: 10,
  } as ViewStyle,

  TinyCarouselItem: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  } as ViewStyle,

  TinyCarouselImageContainer: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.palette.greyF2,
    paddingVertical: 14,
    paddingHorizontal: 10,
  } as ViewStyle,

  TinyCarouselImage: {
    width: 50,
    height: 50,
  } as ImageStyle,

  TinyCarouselText: {
    marginTop: 16,
    fontSize: 11,
    color: colors.palette.greyFC,
  } as TextStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  HeaderAddCashButton: {
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  AmountText: {
    color: colors.palette.black
  } as TextStyle,

  HeaderCenterComponent: {
    height: 30,
    width: 138,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginLeft: -16,
  } as ViewStyle,

  LeftContainerSmall: {
    width: 100
  } as ViewStyle,

  LeftContainerLarge: {
    width: 200
  } as ViewStyle,
})
