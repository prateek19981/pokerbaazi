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
    backgroundColor: colors.inverseWhiteBlackColor,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingLeft: 16,
  } as ViewStyle,

  DescriptionText: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.greyB3,
    marginBottom: 20,
  } as TextStyle,

  CoinAccumulatedText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 25,
    color: isDark ? colors.palette.whiteEA : colors.palette.black5F,
    marginTop: 5,
  } as TextStyle,

  CoinAccumulatedValueText: {
    fontFamily: fonts.medium,
    fontSize: 40,
    textAlign: 'center',
    lineHeight: 48,
    color: colors.inverseBlackWhiteColor,
    marginTop: 13,
  } as TextStyle,

  DateText: {
    fontSize: 16,
    textAlign: 'left',
    color: colors.palette.grey8B,
    lineHeight: 23
  } as TextStyle,

  IconContainer: {
    alignItems: 'center',
    height: 48,
    width: 48,
    justifyContent: 'center'
  } as ViewStyle,

  DateSeparator: {
    textAlign: 'center',
    marginHorizontal: 8,
    alignSelf: 'center'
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
    lineHeight: 15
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
    marginBottom: 63,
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
  },
  DateFilterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.inverseWhiteBlackColor,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: colors.palette.greyD3D,
    marginTop: 9,
    marginRight: 23
  },

  DateFilterScreenContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
  } as ViewStyle,

  DateFromText: {
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.black00
  } as TextStyle,

  DateToContainer: {
    marginTop: 24
  } as ViewStyle,

})
