import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors, _isDark) => ({

  UserInfoContainer: {
    backgroundColor: colors.palette.black1618
  } as ImageStyle,

  UserBgImageContainer: {
    paddingTop: Device.insetTop || 16,
    paddingBottom: 12,
    paddingHorizontal: 16
  } as ImageStyle,

  UserInfoContainerTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  } as ViewStyle,

  AvatarImage: {
    width: 44,
    height: 44
  } as ImageStyle,

  AvatarAicImage: {
    borderWidth: 0
  } as ImageStyle,

  UpdateUsernameNudge: {
    position: 'absolute',
    top: 0,
    right: 10,
    backgroundColor: colors.palette.redD74,
    width: 12,
    height: 12,
    borderRadius: 6
  } as ViewStyle,

  UserDetails: {
    marginLeft: 10,
    flex: 1
  } as ViewStyle,

  UserNickname: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.palette.white
  } as TextStyle,

  EditUsernameContainer: {
    flexDirection: 'row',
    marginTop: 2,
    alignItems: 'center'
  } as ViewStyle,

  EditUsernameText: {
    fontFamily: fonts.medium,
    color: colors.palette.greyDC,
    fontSize: 12
  } as TextStyle,

  EditUsernameIcon: {
    width: 10,
    height: 10,
    marginLeft: 4,
    tintColor: colors.palette.white
  } as ImageStyle,

  UserNicknameProfile: {
    fontFamily: fonts.medium,
    color: colors.palette.greyDC,
    fontSize: 12,
    marginTop: 2
  } as TextStyle,

  ProfileArrow: {
  } as ViewStyle,

  AicTransparentImage: {
    width: 64,
    height: 78,
    position: 'absolute',
    bottom: -26,
    right: '30%',
    zIndex: 0
  } as ImageStyle,

  bannerContainer: {
    flexGrow: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 1
  } as ViewStyle

}))
