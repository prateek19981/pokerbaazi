import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export default StyleSheet.create({
  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.green_29,
  } as ViewStyle,

  ParentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  AvatarImage: {
    marginLeft: 21,
  } as ImageStyle,

  UserLevelImageTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  UserAvatar: {
    marginLeft: 5,
    height: 50,
    width: 50,
  } as ImageStyle,

  UserNameContainer: {
    marginLeft: 12,
  } as ViewStyle,

  Separator: {
    width: '100%',
    marginTop: 18,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.palette.white,
    opacity: 0.1,
  } as ImageStyle,

  ContentContainer: {
    flex: 1,
    paddingTop: 20,
  },

  CheckBoxImage: {
    height: 20,
    width: 20,
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue_01,
    height: 20,
    width: 20,
  } as ImageStyle,

  UserLevelImage: {
    marginLeft: 5,
    height: 30,
    width: 30,
  } as ImageStyle,

  UserLevel: {
    marginLeft: 5,
    color: colors.palette.white,
  } as TextStyle,

  ProfileArrow: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 18,
  } as ViewStyle,

  DrawerIconTextContainer: {
    flexDirection: 'row',
    marginLeft: 22,
    marginTop: 18,
  } as ViewStyle,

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
    marginTop: 18,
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

  DrawerListText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  Line: {
    height: 1,
    backgroundColor: colors.palette.grey_DB,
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
    color: colors.palette.grey_6FC,
    marginTop: 13,
  } as TextStyle,

  LabelStyle: {
    fontSize: 14,
    color: colors.palette.black,
  },
})
