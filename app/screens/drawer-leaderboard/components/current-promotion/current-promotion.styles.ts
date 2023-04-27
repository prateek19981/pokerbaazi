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
    marginTop: 10,
  } as ViewStyle,
  InnerContainer: {
    flex: 1,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1.5,
    borderBottomWidth: 0.2,
    borderRightWidth: 2,
    borderColor: colors.palette.white25,
    paddingHorizontal: 20,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
  } as ViewStyle,

  CashItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  LottieImage: {
    height: 80,
    width: 80
  } as ViewStyle,
  InfoBlock: {
    flex: 1,
    paddingLeft: 10,
  },
  prizeBlock: {
    alignItems: 'flex-end',
  },
  SmallCup: { height: 20, width: 20 },

  Heading: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  },

  SubText: {
    fontSize: 12,
    color: colors.palette.grey84,
    paddingTop: 5
  },
  SubTextPrize: {
    fontSize: 12,
    color: colors.palette.greyBDB,
    paddingTop: 5
  },

  ValueText: {
    fontFamily: fonts.bold,
    fontSize: 22,
    marginLeft: 5,
    includeFontPadding: false,
    color: colors.palette.white,
  } as TextStyle,
})
