import { Device } from '@baazi-games/rn-utils-device'
import { TOURNEY_DETAILS_SCREENS_PADDING } from '@constants'
import { images } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingTop: TOURNEY_DETAILS_SCREENS_PADDING
  } as ViewStyle,

  SearchInputContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    height: 44,
    borderWidth: 1,
    borderRadius: 8,
    borderCurve: 'continuous',
    paddingRight: 8,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    width: Device.screenWidth - 32,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 12
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 100
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    lineHeight: 20,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular
  } as TextStyle,

  FooterRowContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  HeaderOuterContainer: {
    paddingTop: 12,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  HeaderContainer: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: isDark ? colors.headerColor : colors.palette.black05,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.headerColor : colors.palette.black05,
    paddingVertical: 4,
    paddingLeft: 31,
    paddingRight: 31,
    marginBottom: 10,
    flexDirection: 'row'
  } as ViewStyle,

  HeaderFirstItemOfRow: {
    width: 44,
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderSecondItemOfRow: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderThirdItemOfRow: {
    width: 140,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderThirdItemOfRowFinished: {
    width: 90,
    paddingVertical: 8,
    paddingRight: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderContentContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20
  } as ViewStyle,

  RankContainer: {
    flex: 1
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ChipsContainer: {
    flex: 1,
    alignItems: 'flex-end'
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular
  } as TextStyle,

  SwitchStyle: {
    transform: [{ scale: 0.85 }],
    marginLeft: 4
  } as ViewStyle
})

export const emptyFilteredListProps = {
  detail: 'No player found',
  lottieSource: images.image_no_user,
  style: {
    height: 172,
    width: 172
  } as ViewStyle
}

export const emptyPlayerListProps = {
  detail: 'No participants yet',
  lottieSource: images.image_no_results
}

export const ErrorLottieTopMargin = {
  justifyContent: 'center',
  marginTop: 100
} as ViewStyle
