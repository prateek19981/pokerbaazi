import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const HOME_BANNERS_MARGIN_H = 16

// const viewportWidth = Device.screenWidth
const viewportHeight = Device.screenHeight

// const BACKGROUND_IMAGE_ASPECT_RATIO = 375 / 812
const BACKGROUND_IMAGE_WIDTH = Device.screenWidth
// const BACKGROUND_IMAGE_HEIGHT = BACKGROUND_IMAGE_WIDTH / BACKGROUND_IMAGE_ASPECT_RATIO

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TableRoundButton: {
    height: 24,
    width: 24,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: isDark ? colors.headerColor : colors.palette.white,
    borderBottomWidth: isDark ? 0 : 1,
  } as ViewStyle,

  LeftContainerSmall: {
    width: 100
  } as ViewStyle,

  LeftContainerLarge: {
    width: 200
  } as ViewStyle,

  ImageContainer: {
    width: BACKGROUND_IMAGE_WIDTH,
    height: viewportHeight
  } as ImageStyle,

  NotificationDot: {
    position: 'absolute',
    right: 2,
    top: 2,
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  Banners: {
    marginTop: 20
  } as ViewStyle,

  SectionParentContainer: {
    paddingBottom: 80,
  } as ViewStyle,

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

  SectionBannersScrollableView: {
    marginTop: 16,
    paddingLeft: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  RecentlyPlayedScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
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

  TinyCarouselContainer: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 16,
  } as ViewStyle,

  TinyCarouselItemContainer: {
    marginRight: 16,
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TinyCarouselItemImage: {
    width: 94,
    height: 102,
    borderRadius: 12,
    overflow: 'hidden',
  } as ImageStyle,

  TinyCarouselItemText: {
    marginTop: 20,
    fontSize: 10,
    color: colors.palette.grey4F4F,
  } as TextStyle,

  ListContainer: {
    flexGrow: 1,
    flexDirection: 'row',
  },

  ItemTitle: {
    fontSize: 10,
    color: colors.palette.grey4F4F,
    fontFamily: fonts.regular,
    marginTop: 12
  },

  AddCashButton: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    backgroundColor: colors.palette.transparent,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 5,
    paddingHorizontal: 5,
    width: 70,
    height: 26
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  AmountText: {
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  CancelButton: {
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.white,
    borderWidth: 1
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.grey646,
  } as TextStyle
})
