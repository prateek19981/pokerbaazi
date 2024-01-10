import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  LeftContainerSmall: {
    width: 100
  } as ViewStyle,

  LeftContainerLarge: {
    width: 200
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

})
