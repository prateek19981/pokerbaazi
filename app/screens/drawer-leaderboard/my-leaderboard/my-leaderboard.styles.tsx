import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.black18,
  } as ViewStyle,

  CashItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  InfoBlock: {
    flex: 0.8,
    paddingLeft: 10,
  },
  prizeBlock: {
    flex: 1,
    alignItems: 'flex-end',
    paddingRight: 20,
  },
  SmallCup: { height: 19, width: 19 },

  Heading: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  },

  SubText: {
    fontSize: 12,
    color: colors.palette.whiteEA,
  },

  ValueText: {
    fontFamily: fonts.bold,
    fontSize: 22,
    marginLeft: 5,
    includeFontPadding: false,
    color: colors.palette.white,
  } as TextStyle,
})
