import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { TOURNEY_CARD_HEIGHT } from '../tourney-list-item/tourney-list-item.styles'

const IS_SCREEN_WIDTH_BELOW_400 = Device.screenWidth < 400

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ScrollableView: {
    marginTop: 4,
    flexGrow: 1,
    flexDirection: 'row'
  } as ViewStyle,

  Shimmer: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: 130,
    width: 200,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyEC
  } as ViewStyle,

  ShimmerContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  ShimmerStyle: {
    marginHorizontal: 16,
    marginVertical: 8,
    height: TOURNEY_CARD_HEIGHT,
    width: 300,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 16
  } as ViewStyle,

  FooterContainer: {
    marginHorizontal: 32,
    marginVertical: 8,
    height: 130,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  FooterContainerButton: {
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    borderRadius: 4,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 4
  } as ViewStyle,

  FooterText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  FooterTextButton: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular
  } as TextStyle,

  SectionContainer: {
    marginTop: 6,
    marginBottom: 24,
    flex: 1,
    flexDirection: 'column'
  } as ViewStyle,

  SectionHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-around',
    marginHorizontal: 20
  } as ViewStyle,

  SectionHeaderTextContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  } as ViewStyle,

  SectionMainTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  SectionHeaderRedirectionContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 6,
    marginTop: 4
  } as ViewStyle,

  SectionRedirectionText: {
    fontSize: 14,
    marginRight: 8,
    color: isDark ? colors.palette.greyCC : colors.palette.greyD4D,
    fontFamily: fonts.regular
  } as TextStyle,

  TourneyStyle: {
    width: IS_SCREEN_WIDTH_BELOW_400 ? 335 : 350,
    marginLeft: 16,
    marginRight: 0
  } as ViewStyle
})
