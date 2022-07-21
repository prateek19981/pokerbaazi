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

export const HOME_BANNERS_MARGIN_H = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
  } as ViewStyle,

  SectionParentContainer: {
    paddingBottom: 80,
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
    // marginBottom: 34
  } as ViewStyle,

  ScrollView: {
    paddingHorizontal: 16,
  } as ViewStyle,

  FeedsCard: {
    paddingBottom: 20
  } as ViewStyle,

  PromotionalCard: {
    marginHorizontal: 18,
  } as ViewStyle,

  QuizTile: {
    // marginLeft: 16,
    marginRight: 16,
    backgroundColor: colors.palette.blue2SK,
    borderRadius: 16,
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

  LeftContainerLarge: {
    width: 200
  } as ViewStyle,

  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  SectionBannersScrollableVerticalView: {
    marginTop: 16,
    paddingLeft: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
  } as ViewStyle,

  SectionBanner: {
    // flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },

  SectionBannersScrollableView: {
    marginTop: 16,
    paddingLeft: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  SectionBannerShadow: {
    borderRadius: 20,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  } as ViewStyle,

  SectionBannerImage: {
    borderRadius: 8,
  } as ImageStyle,

  SectionBannersGridView: {
    flexDirection: 'row',
  } as ViewStyle,

  SectionGridBannerImage: {
    flex: 1,
  } as ImageStyle,

  ItemTitle: {
    fontSize: 10,
    color: colors.palette.grey4F4F,
    fontFamily: fonts.regular,
    marginTop: 12
  },

  SectionContainer: {
    marginTop: 6,
    marginBottom: 24,
    flex: 1,
    flexDirection: 'column',
  } as ViewStyle,

  SectionHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-around',
  } as ViewStyle,

  SectionHeaderTextContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  } as ViewStyle,

  SectionMainTitle: {
    fontSize: 18,
    fontFamily: fonts.medium,
  } as TextStyle,

  SectionSubTitle: {
    fontSize: 14,
    marginTop: 6,
  } as TextStyle,

  SectionHeaderRedirectionContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 6,
    marginTop: 4,
  } as ViewStyle,

  SectionRedirectionText: {
    fontSize: 14,
    marginRight: 8,
    color: colors.palette.greyD4D,
  } as TextStyle,
})
