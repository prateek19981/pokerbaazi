import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_WIDTH } from '../../../constants'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ProgressBarContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
    height: 44,
    flexDirection: 'row',
  } as ViewStyle,

  ShowDownProgressContainer: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    width: POPUP_WIDTH - 32,
    height: 40,
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  RowAlignedText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  OrangeProgressBarText: {
    color: colors.palette.yellow42,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginLeft: 4,
  } as TextStyle,

  BlueProgressBarText: {
    color: colors.palette.blueE3,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginLeft: 4,
  } as TextStyle,

  OrangePercentageText: {
    color: colors.palette.yellow42,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 6,
  } as TextStyle,

  BluePercentageText: {
    color: colors.palette.blueE3,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 6,
  } as TextStyle,
})
