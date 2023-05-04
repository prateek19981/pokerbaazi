import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    marginRight: 15,
    marginTop: 10,
    borderTopWidth: 1.5,
    borderBottomWidth: 0.2,
    borderRightWidth: 2,
    borderColor: colors.palette.white25,
  } as ViewStyle,

  GradientContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
  } as ViewStyle,

  InnerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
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

  //   StakeChips Styles

  StakeChipsContainer: {
    flexDirection: 'row',
    marginTop: 10
  } as ViewStyle,

  StakeChipsItemContainer: {
    marginLeft: 15,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ChipImage: {
    height: 65,
    width: 65
  } as ImageStyle,

  StakeLabelPrimary: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    position: 'absolute',
  } as TextStyle,

  StakeLabelSecondary: {
    fontSize: 8,
    fontFamily: fonts.regular,
  } as TextStyle,

  StakeBlinds: {
    fontSize: 10,
    textAlign: 'center',
    position: 'absolute',
    right: 10,
    left: 10,
    color: colors.palette.white,
  } as TextStyle

})
