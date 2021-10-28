import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const HOME_BANNERS_MARGIN_H = 16

export const styles = StyleSheet.create({

  TableRoundButton: {
    height: 24,
    width: 24,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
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

  SectionBannersScrollableVerticalView: {
    marginTop: 16,
    paddingLeft: 16,
  } as ViewStyle,

  SectionBanner: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },

  SectionBannerShadow: {
    borderRadius: 20,
    backgroundColor: colors.palette.white,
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
    borderRadius: 10,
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
    fontFamily: "FiraSans-Regular",
    marginTop: 12
  },
})
