import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    borderBottomWidth: 0,
    paddingHorizontal: 21,
    backgroundColor: colors.headerColor,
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

  IconAvatar: {
    height: 32,
    width: 32,
    borderColor: colors.palette.white,
    borderRadius: 16,
    borderWidth: 1.5,
  },

  UserAvatarComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  UserNicknameText: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  HeaderTitleWidth: {
    width: Device.screenWidth * 0.7,
  },

  UserNameContainer: {
    marginLeft: 6
  } as ViewStyle,

  OnlinePlayerCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  OnlinePlayerCount: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey646
  } as ViewStyle,

  OnlineIcon: {
    height: 4,
    width: 4,
    borderRadius: 100,
    backgroundColor: colors.palette.green00E,
    marginRight: 2
  } as ViewStyle,
})
