import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const BORDER_RADIUS = 16
const SETTINGS_ITEM_PADDING = 12

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  FlatListContainer: {
    paddingHorizontal: 16,
  } as ViewStyle,

  SectionContainer: {
    marginTop: 30,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: BORDER_RADIUS,
    elevation: 14,
  } as ViewStyle,

  SettingsContentContainer: {
    flexDirection: 'column',
    paddingLeft: 22,
    paddingTop: SETTINGS_ITEM_PADDING,
  } as ViewStyle,

  SettingsItemContainer: {
    paddingRight: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  SettingsIconTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  SettingsTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  SettingsBottomBorder: {
    height: 1,
    backgroundColor: isDark ? colors.palette.grey2B : colors.palette.greyEB,
    marginTop: SETTINGS_ITEM_PADDING,
  } as ViewStyle,

  SettingsBottomBorderDisabled: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  BuyInPreferencesContainer: {
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.grey2B : colors.palette.greyEB,
    paddingTop: 32,
  } as ViewStyle,

  BuyInPreferencesTitle: {
    paddingLeft: 22,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  BuyInOptionsContainer: {
    paddingTop: 8,
  } as ViewStyle,

  BuyInPreferenceContainer: {
    paddingTop: 16,
  } as ViewStyle,

  BuyInItemContainer: {
    paddingLeft: 22,
    paddingRight: 15,
  } as ViewStyle,

  BuyInItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  BuyInLastPreferenceContainer: {
    paddingBottom: 16,
  } as ViewStyle,

  BuyInPreferenceSelected: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingVertical: 2 * SETTINGS_ITEM_PADDING,
  } as ViewStyle,

  BuyInTopBorder: {
    borderTopColor: colors.palette.black2125,
    borderTopWidth: 0.5,
  } as ViewStyle,

  SliderContainer: {
    alignSelf: 'center',
    width: '100%'
  } as ViewStyle,

  CheckboxContainer: {
    paddingHorizontal: 10,
  } as ViewStyle,

  CheckboxBorder: {
    marginVertical: 16,
    marginHorizontal: 10,
    height: 0.5,
    backgroundColor: colors.palette.black212,
    opacity: 0.2,
  } as ViewStyle,

  CheckboxBorderBottom: {
    marginBottom: 0,
  } as ViewStyle,

  CheckContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    padding: 0,
  } as ViewStyle,

  CheckTextStyle: {
    color: colors.palette.black212,
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 12,
  } as TextStyle,

  BuyInPreferenceInfoIcon: {
    width: 14,
    height: 14,
    marginLeft: 4,
  } as ImageStyle,

  Triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 14,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.inverseBlueWhiteColor,
    marginLeft: 80,
  } as ViewStyle,

  InfoView: {
    backgroundColor: colors.inverseBlueWhiteColor,
    paddingHorizontal: 0,
    paddingVertical: 5,
    width: 225,
    height: 'auto'
  } as ViewStyle,

  InfoText: {
    color: colors.inverseWhiteBlackColor,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  Thumb: {
    width: 40,
    height: 18,
    position: 'absolute',
  },

  PaddingBottom: {
    height: 100,
  } as ViewStyle,
})
