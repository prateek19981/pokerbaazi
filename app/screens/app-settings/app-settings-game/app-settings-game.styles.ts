import { StyleSheet, ViewStyle } from 'react-native'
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
    borderBottomWidth: 1,
  } as ViewStyle,

  FlatListContainer: {
    marginHorizontal: 16,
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
    backgroundColor: isDark ? colors.palette.greyFC : colors.palette.greyEB,
    marginTop: SETTINGS_ITEM_PADDING,
  } as ViewStyle,

  SettingsBottomBorderDisabled: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  PaddingBottom: {
    height: 100,
  } as ViewStyle,
})
