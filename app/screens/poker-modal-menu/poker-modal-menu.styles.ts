import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const screenWidth = Device.screenWidth

export const styles = StyleSheet.create({

  PokerMenuModal: {
    flex: 1,
    width: screenWidth * 0.8,
    backgroundColor: colors.transparent,
    alignSelf: 'flex-start'
  },
  Container: {
    paddingTop: Device.insetTop,
    height: '100%',
    backgroundColor: colors.palette.green29,
  } as ViewStyle,

  Divider: {
    backgroundColor: colors.palette.greyDivider,
  } as ViewStyle,

  UserInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 24,
  } as ViewStyle,

  AvatarImage: {
    width: 48,
    height: 48,
    marginLeft: 16,
    marginRight: 8,
  } as ImageStyle,

  UserDetails: {
    flexDirection: 'column',
  } as ViewStyle,

  UserNickname: {
    marginLeft: 8,
    color: colors.palette.white,
  } as ViewStyle,

  UserLevel: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
  } as ViewStyle,

  UserLevelIcon: {
    width: 34,
    height: 26,
    marginLeft: 2,
  } as ImageStyle,

  UserLevelText: {
    marginLeft: 0,
    color: colors.palette.white,
  } as TextStyle,

  ProfileArrow: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 24,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingTop: 20,
  },

  CheckBoxImage: {
    tintColor: colors.palette.grey57,
    height: 20,
    width: 20,
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue01,
    height: 20,
    width: 20,
  } as ImageStyle,

  Button: {
    flexDirection: 'row',
    marginLeft: 24,
    marginTop: 16,
    marginBottom: 16,
  } as ViewStyle,

  ButtonItems: {
    flexDirection: 'row',
    marginLeft: 24,
    marginVertical: 5,
    marginEnd: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  ButtonItemsText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    flex: 1
  },

  StepAwayItems: {
    flexDirection: 'row',
    marginLeft: 24,
    marginVertical: 5,
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  FirstDrawerIconTextContainer: {
    flexDirection: 'row',
    marginLeft: 22,
    marginTop: 18,
  } as ViewStyle,

  LastDrawerIconTextContainer: {
    flexDirection: 'row',
    marginLeft: 22,
    marginTop: 18,
    paddingBottom: 31,
  } as ViewStyle,

  DrawerRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 22,
    marginTop: 16,
    marginBottom: 16,
  } as ViewStyle,

  RightRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  LeftRowContainer: {
    alignItems: 'center',
    marginRight: 22,
  } as ViewStyle,

  DropDownCloseIcon: {
    transform: [{ rotate: '0deg' }],
  } as {},

  DropDownOpenIcon: {
    transform: [{ rotate: '90deg' }],
  } as {},

  DropDownContainer: {
    marginLeft: 22,
  } as ViewStyle,

  MenuItemText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  Line: {
    height: 1,
    backgroundColor: colors.palette.greyDB,
  } as ViewStyle,

  HelpContainer: {
    justifyContent: 'flex-end',
    marginBottom: 24,
    alignItems: 'center',
    height: 75,
  } as ViewStyle,

  HelpIconText: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  HelpText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black,
    marginLeft: 9,
  } as TextStyle,

  HelpArrow: {
    marginLeft: 12,
  } as ImageStyle,

  AppVersionText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    marginTop: 13,
  } as TextStyle,

  LabelStyle: {
    fontSize: 14,
    color: colors.palette.black,
  },

  SitOutArrow: {
    color: colors.palette.whiteFF,
  } as TextStyle,
})
