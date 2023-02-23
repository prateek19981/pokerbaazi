import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    height: 100,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: 'row',
    marginRight: 15,
  } as ViewStyle,
  InnerContainer: {
    flex: 1,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.palette.white25,
    paddingHorizontal: 20,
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
