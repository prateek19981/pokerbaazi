import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'
import { Device } from '../../../app/utils/device'

const width = Device.screenWidth

export default StyleSheet.create({
  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.greyFA,
  } as ViewStyle,

  UserInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  AvatarImage: {
    marginLeft: 21,
  } as ImageStyle,

  UserLevelText: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  UserAvatar: {
    marginLeft: 5,
    height: 50,
    width: 50,
  } as ImageStyle,

  UserNickname: {
    marginLeft: 12,
  } as ViewStyle,

  UserLevelIcon: {
    marginLeft: 5,
    height: 30,
    width: 30,
  } as ImageStyle,

  UserLevelText: {
    marginLeft: 5,
  } as TextStyle,

  ProfileArrow: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 18,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
  } as ViewStyle,

  MenuItem: {
    flexDirection: 'row',
    marginLeft: 22,
    marginTop: 31,
  } as ViewStyle,

  LastDrawerIconTextContainer: {
    flexDirection: 'row',
    marginLeft: 22,
    marginTop: 31,
    paddingBottom: 31,
  } as ViewStyle,

  MenuItemText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black,
  } as TextStyle,

  Line: {
    height: 1,
    backgroundColor: colors.palette.greyDB,
  } as ViewStyle,

  LineWithMargin: {
    height: 1,
    backgroundColor: colors.palette.greyDB,
    marginTop: 20,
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
  },

  AppVersionText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: 13,
  } as TextStyle,

  DrawerStyle: {
    width: width * 0.81,
  },

  LabelStyle: {
    fontSize: 14,
    color: colors.palette.black,
  },

})
