import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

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
  } as ViewStyle,

  SectionContainer: {
    marginTop: 6,
    marginBottom: 6,
    flex: 1,
    flexDirection: 'column',
  } as ViewStyle,

  SectionHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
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

  FindingLottie: {
    height: 70,
    width: 70,
  },

  FindingLottieContainer: {
    transform: [{ scaleX: -1 }],
    height: 106,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  } as ViewStyle,
})
