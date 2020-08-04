import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'
import device from '../../../app/utils/device'

const width = device.screenWidth

export default StyleSheet.create({
  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.grey_FA,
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

  UserLevelImage: {
    marginLeft: 5,
    height: 30,
    width: 30,
  } as ImageStyle,

  UserLevel: {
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

  DrawerIconTextContainer: {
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

  DrawerListText: {
    marginLeft: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black,
  } as TextStyle,

  Line: {
    height: 1,
    backgroundColor: colors.palette.grey_DB,
  } as ViewStyle,

  LineWithMargin: {
    height: 1,
    backgroundColor: colors.palette.grey_DB,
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
    color: colors.palette.grey_6FC,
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
