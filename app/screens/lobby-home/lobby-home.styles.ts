import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const BACKGROUND_IMAGE_WIDTH = Device.screenWidth

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TableRoundButton: {
    height: 24,
    width: 24,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ContainerBackground: {
    backgroundColor: colors.screenBackgroundColorHigh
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
    flex: 1,
    width: BACKGROUND_IMAGE_WIDTH,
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

  RecentlyPlayedScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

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
    width: 76,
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
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  CancelButton: {
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.white,
    borderWidth: 1
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.grey646,
  } as TextStyle,

  NudgeContainer: {
    bottom: Device.isIOS ? Device.insetBottom + 44 : 58
  } as ViewStyle,

  UpdateNudgeContainer: {
    paddingRight: 10,
    bottom: Device.isIOS ? Device.insetBottom + 54 : 68
  } as ViewStyle,

  LottieView: {
    height: 60,
    width: 60,
    transform: [{ scale: 0.85 }]
  } as ViewStyle,

  Timer: {
    color: colors.palette.black00,
  } as TextStyle,
})
