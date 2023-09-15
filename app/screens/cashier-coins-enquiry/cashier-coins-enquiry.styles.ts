import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  InnerContainer: {
    flex: 1,
    marginHorizontal: 16
  } as ViewStyle,

  DateSectionContainer: {
    flexDirection: 'row',
    marginTop: 24,
    marginBottom: 12,
  } as ViewStyle,

  DateContainer: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.grey9E : colors.palette.blue04,
  } as ViewStyle,

  DescriptionText: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.grey70,
    marginBottom: 20,
    fontFamily: fonts.regular,
  } as TextStyle,

  CoinAccumulatedText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 25,
    color: isDark ? colors.palette.whiteEA : colors.palette.black5F,
    marginTop: 5,
  } as TextStyle,

  CoinAccumulatedValueContainer: {
    marginTop: 20
  } as TextStyle,

  CoinAccumulatedValueText: {
    fontFamily: fonts.medium,
    fontSize: 40,
    textAlign: 'center',
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  DateText: {
    fontSize: 12,
    color: colors.palette.grey8B,
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.regular,
  } as TextStyle,

  IconContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DateSeparator: {
    marginHorizontal: 4,
  } as TextStyle,

  JC: {
    justifyContent: 'center'
  } as ViewStyle,

  ErrorDescriptionText: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.red,
    marginBottom: 33,
  } as TextStyle,

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  PickerModal: {
    justifyContent: 'center'
  } as ViewStyle,

  DetailsContainer: {
    flex: 1
  } as ViewStyle,

  SubText: {
    fontSize: 10,
    textAlign: 'center',
    color: isDark ? colors.palette.greyB3 : colors.palette.grey8B,
    lineHeight: 15,
    fontFamily: fonts.regular,
  } as TextStyle,

  CoinsIcon: {
    alignSelf: 'center',
    marginVertical: 10,
  },
  FilterIconContainer: {
    flexDirection: 'row',
    width: 66,
    height: 32,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.grey9E : colors.palette.blue04,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center'
  },
  FilterIcon: {
    width: 13.5,
    height: 13.5,
    marginRight: 5,
  },
  FilterText: {
    fontSize: 12,
    lineHeight: 16,
    color: isDark ? colors.palette.grey9E : colors.palette.blue04,
    fontFamily: fonts.regular,
  },

  HowContainer: {
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  } as ViewStyle,

  HowText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    textDecorationLine: 'underline',
    color: colors.palette.blueA2,
  } as TextStyle,
})
