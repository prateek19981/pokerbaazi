import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  ScrollView: {

  } as ViewStyle,

  ScrollViewContentContainer: {
    paddingBottom: 150,
  } as ViewStyle,

  EmptyView: {
    paddingVertical: 30,
    backgroundColor: colors.screenBackgroundColorHigh,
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
    height: 54,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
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

  BonusNotAllowedText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 10,
    marginTop: 15,
    marginBottom: 4,
    color: isDark ? colors.palette.red4E : colors.palette.red06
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
    color: isDark ? colors.palette.whiteEA : colors.palette.black80,
    marginLeft: 5,
    includeFontPadding: false,
  },

  ResetButton: {
    borderColor: isDark ? colors.palette.white : colors.palette.gre7A7,
    borderRadius: 8,
    borderWidth: 1,
    height: 44,
    flex: 1,
    marginRight: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },

  StartButton: {
    borderRadius: 8,
    height: 44,
    flex: 1,
    marginLeft: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green036,
  },

  ButtonsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: Device.screenWidth,
    paddingHorizontal: 15,
    paddingBottom: Device.insetBottom ? Device.insetBottom + 20 : 20,
    paddingTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.inverseWhiteBlackColor,
    borderTopWidth: 1,
    borderColor: isDark ? colors.palette.transparent : colors.palette.greyC8,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    fontSize: 13,
  } as TextStyle,

  StartButtonText: {
    color: colors.palette.white
  } as TextStyle,

  ResetButtonText: {
    color: isDark ? colors.palette.white : colors.palette.gre7A7
  } as TextStyle,

})
