import { ImageStyle, Insets, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    borderBottomWidth: 0,
    paddingHorizontal: 21,
    borderBottomColor: Device.isSchool ? colors.palette.grey4E4 : colors.palette.white,
    backgroundColor: Device.isSchool ? colors.palette.white : colors.headerColor,
    paddingTop: Device.statusBarHeight,
    height: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
  } as ViewStyle,

  IosModalContainer: {
    paddingTop: 0,
    height: 60,
  } as ViewStyle,

  ContainerRight: {
    flexDirection: 'row',
  } as ViewStyle,

  CenterContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Triangle: {
    marginTop: 6,
    marginLeft: 3,
    borderWidth: 5,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent,
    borderTopColor: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 32,
    width: 32,
  } as ViewStyle,

  IconBackHitSlop: {
    top: 44,
    bottom: 44,
    left: 44,
    right: 44
  } as Insets,

  IconAvatar: {
    height: 36,
    width: 36,
    borderColor: colors.palette.white,
    borderRadius: 20,
    borderWidth: 1,
  },

  UserAvatarComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  UserNicknameText: {
    fontSize: 14,
    lineHeight: 14.4,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  HeaderTitleWidth: {
    width: Device.screenWidth * 0.7,
  },

  UserNameContainer: {
    marginLeft: 6,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    alignContent: 'center'
  } as ViewStyle,

  OnlinePlayerCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    marginTop: 2,
  } as ViewStyle,

  OnlinePlayerCount: {
    fontSize: 12,
    lineHeight: 14,
    color: isDark ? colors.palette.greyCC : colors.palette.grey646,
    fontFamily: fonts.regular,
  } as TextStyle,

  OnlineIcon: {
    height: 6,
    width: 6,
    borderRadius: 100,
    backgroundColor: colors.palette.green00E,
    marginRight: 4
  } as ViewStyle,

  FreeAvatar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  VipContainer: {
    marginLeft: 12
  } as ViewStyle,

  VipImage: {
    height: 28,
    width: 166
  } as ImageStyle,

  UpdateUsernameNudge: {
    position: 'absolute',
    top: 2,
    bottom: 0,
    left: 22,
    right: 0,
    backgroundColor: colors.palette.redD74,
    width: 12,
    height: 12,
    borderRadius: 6,
  } as ViewStyle,
})
