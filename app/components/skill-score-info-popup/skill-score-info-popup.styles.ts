import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../screens/poker-tables/poker-modals/constants'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ParentContainer: {
    flex: 1
  } as ViewStyle,

  Container: {
    borderRadius: 16,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: Device.insetBottom || 16,
    paddingHorizontal: 16
  } as ViewStyle,

  ContentContainer: {
    paddingTop: 16,
    paddingBottom: 100
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 16
  } as ViewStyle,

  StatsHeader: {
    textAlign: 'center',
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 18,
    marginRight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  BottomSheetHandleIndicatorStyle: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle,

  LeaderboardFormulaMainText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.sideDrawerHeaderTextColorV2
  } as TextStyle,

  SkillScoreFormulaContainer: {
    flex: 1,
    marginTop: 16,
    backgroundColor: colors.sideDrawerContentHighlightBackgroundColorV2,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: colors.sideDrawerContentHighlightBorderColorV2,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LeaderboardFormulaSubText: {
    flex: 1,
    fontSize: 18,
    textAlign: 'center',
    fontFamily: fonts.bold,
    color: colors.sideDrawerHeaderTextColorV2
  } as TextStyle,

  LeaderboardFormulaSub2Text: {
    flex: 1,
    marginTop: 16,
    fontSize: 13,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: colors.sideDrawerHeaderTextColorV2
  } as TextStyle,

  LeaderboardFormulaHelperText: {
    marginTop: 16,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.sideDrawerHeaderTextColorV2
  } as TextStyle
})
