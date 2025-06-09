import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { FILTERS_CONTAINER_HEIGHT } from '../../../screens/home-tourney/home-tourney.styles'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    marginTop: 0,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,
  Gradient: {
    height: 18,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,
  MainTourneyBannerWrapper: {
    paddingLeft: 16,
    marginTop: -25,
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    marginTop: 8,
    height: 30,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 8,
  } as ViewStyle,

  ContentContainerStyle: {
    paddingVertical: 6,
  } as ViewStyle,

  EmptyListComponent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,

  ContentIcon: {
    marginLeft: 16,
  },

  ContentValue: {
    marginLeft: 8,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.tournamentSectionHeaderTextColor,
  } as TextStyle,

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
    marginHorizontal: 20,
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
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  SectionSubTitle: {
    fontSize: 14,
    marginTop: 2,
    color: colors.tournamentSectionHeaderTextColor,
    fontFamily: fonts.regular,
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
    fontFamily: fonts.regular,
  } as TextStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20,
    paddingTop: FILTERS_CONTAINER_HEIGHT
  } as ViewStyle,

  ShimmerPlaceholderPadding: {
    paddingTop: 0
  } as ViewStyle,

  ShimmerPlaceholderContainerSng: {
    paddingTop: 0
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8,
  } as ViewStyle,

  HeaderContainer: {
    paddingTop: FILTERS_CONTAINER_HEIGHT
  } as ViewStyle,

  FinishedContainer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.greyC1C1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    height: 40,
    marginTop: 12,
    marginBottom: (25 + Device.insetBottom / 2) + 50,
    paddingHorizontal: 20,
  } as ViewStyle,

  FinishedText: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold,
    fontSize: 12,
  } as TextStyle,
})
