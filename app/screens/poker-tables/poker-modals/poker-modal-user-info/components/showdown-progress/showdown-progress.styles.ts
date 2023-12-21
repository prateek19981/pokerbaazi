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
    left: 10,
    width: POPUP_WIDTH - 140,
    height: 40,
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  RowAlignedText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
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
    width: 50,
    color: colors.palette.yellow42,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 6,
  } as TextStyle,

  BluePercentageText: {
    width: 50,
    color: colors.palette.blueE3,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 6,
  } as TextStyle,

  WhatAreStats: {
    height: 32,
    justifyContent: 'center',
    backgroundColor: colors.palette.black75,
    paddingHorizontal: 6,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WhatAreStatsPlayContainer: {
    height: 12,
    width: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueFD5,
    paddingLeft: 2,
  },

  WhatAreStatsText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 11,
    marginHorizontal: 4,
    marginTop: 1,
  } as TextStyle,
})
