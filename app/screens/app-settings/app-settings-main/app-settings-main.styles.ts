import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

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

  ProfileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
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

  ProfileAvatarInformationContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ProfileAvatarContainer: {

  } as ViewStyle,

  AvatarImage: {
    width: 56,
    height: 56,
  },

  ProfileInformationContainer: {
    flex: 1,
    marginLeft: 10,
    flexDirection: 'column',
    justifyContent: 'center',
  } as ViewStyle,

  UserNickName: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  UserNickNameHelper: {
    marginTop: 4,
    fontSize: 12,
    color: colors.cardViewSecondaryLabelColor,
    paddingRight: 20,

  } as TextStyle,

  ProfileArrowContainer: {
    justifyContent: 'center',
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

  SettingsContentContainerDisabled: {
    backgroundColor: colors.palette.black02,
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
    paddingLeft: 17,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  SettingsTitleTextDisabled: {
    color: isDark ? colors.palette.grey70 : colors.palette.grey70,
  } as ViewStyle,

  SettingsBottomBorder: {
    height: 1,
    backgroundColor: isDark ? colors.palette.greyFC : colors.palette.greyEB,
    marginLeft: 46,
    marginTop: SETTINGS_ITEM_PADDING,
  } as ViewStyle,

  SettingsBottomBorderDisabled: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  NeedHelpContainer: {
    position: 'absolute',
    right: 32,
    bottom: 100,
    height: 36,
    width: 92,
    borderRadius: 4,
    backgroundColor: colors.palette.blue06,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  NeedHelp: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelNeedHelp: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 8,
  } as ViewStyle,

  ListFooter: {
    height: 150
  },

  PaddingBottom: {
    height: 100,
  } as ViewStyle,
})
