import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const BORDER_RADIUS = 16
const SETTINGS_ITEM_PADDING = 8
const ICON_CONTAINER_SIZE = 28
const ICON_IMAGE_SIZE = 16
const AVATAR_IMAGE_SIZE = 56

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  HeaderContainerFree: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  FlatListContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  ProfileContainer: {
    marginTop: 20,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    shadowColor: Device.isAndroid ? colors.palette.black35 : colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: BORDER_RADIUS,
    elevation: 14
  } as ViewStyle,

  ProfileAicContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    paddingVertical: 20,
    paddingHorizontal: 20,
  } as ViewStyle,

  ProfileAvatarInformationContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ProfileAvatarContainer: {

  } as ViewStyle,

  AvatarImage: {
    width: AVATAR_IMAGE_SIZE,
    height: AVATAR_IMAGE_SIZE,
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
    fontSize: 11,
    color: colors.cardViewSecondaryLabelColor,
    paddingRight: 20,
    fontFamily: fonts.regular,
  } as TextStyle,

  ProfileArrowContainer: {
    justifyContent: 'center',
  } as ViewStyle,

  SectionContainer: {
    marginTop: 30,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    shadowColor: Device.isAndroid ? colors.palette.black35 : colors.palette.shadowColor,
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
    marginBottom: SETTINGS_ITEM_PADDING,
  } as ViewStyle,

  SettingsIconTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  IconContainer: {
    backgroundColor: colors.palette.orange,
    borderRadius: 6,
    width: ICON_CONTAINER_SIZE,
    height: ICON_CONTAINER_SIZE,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  IconImage: {
    width: ICON_IMAGE_SIZE,
    height: ICON_IMAGE_SIZE,
  } as ImageStyle,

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
    backgroundColor: isDark ? colors.palette.grey2B : colors.palette.greyEB,
    marginLeft: 46,
  } as ViewStyle,

  SettingsBottomBorderDisabled: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  NeedHelpContainer: {
    position: 'absolute',
    right: 12,
    height: 36,
    bottom: 70 + Device.insetBottom / 2,
    borderRadius: 100,
    backgroundColor: colors.palette.blue00,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.blue2F,

    shadowColor: colors.palette.blue2F,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  NeedHelp: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelNeedHelp: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 6,
  } as ViewStyle,

  PaddingBottom: {
    height: 100,
  } as ViewStyle,

  TabBarNudgeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabBarNudge: {
    marginRight: 10,
  } as ViewStyle,
})
