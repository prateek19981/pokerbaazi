import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -10,
  } as ViewStyle,

  FlashScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
    paddingLeft: 140,
  } as ViewStyle,

  SectionContainer: {
    marginTop: 6,
    marginBottom: 6,
    flex: 1,
    paddingVertical: 10,
    backgroundColor: isDark ? colors.palette.black15 : colors.palette.blue2SK
  } as ViewStyle,

  AnimatedDescription: {
    position: 'absolute',
    height: 100,
    width: 120,
    borderRadius: 10,
    top: 6,
    left: 16,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  SectionHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  } as ViewStyle,

  SectionHeaderSingle: {
    marginBottom: 10,
  } as ViewStyle,

  SectionTitle: {
    fontSize: 14,
    marginTop: 2,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  SectionMainTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  RecommendedStyle: {
    height: 40,
    width: 40
  },

  SectionMainTitleNew: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginTop: 10,
    textAlign: 'center',
  } as TextStyle,

  SectionSubTitle: {
    fontSize: 14,
    color: colors.tournamentSectionHeaderTextColor,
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
    color: isDark ? colors.palette.greyCC : colors.palette.greyD4D,
  } as TextStyle,

  FlashIcon: {
    marginBottom: 8,
  },

  FlashIconText: {
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    fontSize: 14,
  } as TextStyle,

  FlashIconContainer: {
    height: 106,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 24,
  } as ViewStyle,

  CashGameItemContainer: {
    width: Device.screenWidth * 0.8
  } as ViewStyle

})
