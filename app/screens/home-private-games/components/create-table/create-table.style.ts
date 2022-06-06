import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
    height: Device.isAndroid ? (50 + Device.insetTop) : 60,
  } as ViewStyle,

  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  JoinButton: {
    height: 50,
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    elevation: 0,
    shadowOpacity: 0,
    shadowRadius: 0,
    borderWidth: 0,
    borderBottomWidth: 0,
    shadowColor: colors.palette.transparent,
    shadowOffset: {
      width: 0,
      height: 0,
    },
  },

  JoinButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  CardView: {
    marginHorizontal: 16,
    padding: 10,
    marginVertical: 30,
    paddingVertical: 15,
  },

  InfoText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey90,
    textAlign: 'center'
  } as TextStyle,

  BonusNotAllowedText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 10,
    marginTop: 15,
    marginBottom: 4,
    color: isDark ? colors.palette.red4E : colors.palette.red06
  } as TextStyle,

  Title: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  CheckedIconContainer: {
    marginLeft: 8,
  } as ViewStyle,

  CheckedIcon: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
  } as ImageStyle,

  InActive: {
    display: 'none'
  },

  Active: {
    display: 'flex'
  },

  CheckIconWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.palette.greyCAC,
    borderRadius: 5,
    height: 31,
    paddingHorizontal: 8,
    marginRight: 15
  },

  ActiveCheckIconWrapper: {
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
  },

  OptionsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  },

  OptionText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey9E
  } as TextStyle,

  ActiveOptionText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  },

  OptionView: {
    marginBottom: 30
  } as ViewStyle,

  sliderValuesWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  SliderValueText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  } as TextStyle,

  SliderCurrentValue: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  } as TextStyle,

  ContentView: {
    paddingHorizontal: 10
  } as ViewStyle,

  RnPicker: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    marginLeft: 5,
    includeFontPadding: false,
    padding: 0,
    margin: 0
  },

  PickerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  AndroidPickerItemsContainer: {
    width: Device.screenWidth - 72,
    backgroundColor: colors.palette.white,
    alignSelf: 'center',
    borderRadius: 3
  } as ViewStyle,

  PickerLableText: {
    fontSize: 15,
    fontFamily: fonts.medium
  } as TextStyle,

  PickerItemWrapper: {
    padding: 10
  },

  RangeSliderWrapper: {
    marginLeft: -18 / 2,
    marginRight: -15 / 2
  } as ViewStyle

})
