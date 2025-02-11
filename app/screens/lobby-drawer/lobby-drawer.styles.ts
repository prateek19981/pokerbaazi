import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ModalContainer: {
    width: 300
  } as ViewStyle,

  Container: {
    height: Device.screenHeight,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  Divider: {
    backgroundColor: colors.palette.grey3E,
    height: 0.5
  } as ViewStyle,

  UserInfoContainer: {
    backgroundColor: colors.palette.black1618
  } as ImageStyle,

  UserInfoContainerTouchable: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  AvatarImage: {
    width: 48,
    height: 48,
    marginLeft: 16,
    marginRight: 8,
    borderWidth: 2,
    borderColor: colors.palette.white86
  } as ImageStyle,

  AvatarAicImage: {
    borderWidth: 0
  } as ImageStyle,

  UserDetails: {
    flex: 1,
    flexDirection: 'column',
    marginRight: 10
  } as ViewStyle,

  UserNickname: {
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: 8,
    color: colors.palette.white
  } as TextStyle,

  UserNicknameProfile: {
    fontFamily: fonts.regular,
    marginTop: 2,
    fontSize: 12
  } as TextStyle,

  UserLevel: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UserLevelIcon: {
    width: 34,
    height: 26,
    marginLeft: 2
  } as ImageStyle,

  BugIcon: {
    width: 48,
    height: 48,
    marginLeft: 2
  } as ImageStyle,

  UserLevelText: {
    marginLeft: 0,
    color: colors.palette.white
  } as TextStyle,

  ProfileArrow: {
    alignItems: 'flex-end',
    marginRight: 24
  } as ViewStyle,

  ContentContainer: {
    flex: 1
  } as ViewStyle,

  Button: {
    flexDirection: 'row',
    marginLeft: 24,
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: 45,
    overflow: 'hidden'
  } as ViewStyle,

  MenuIconColor: {
    color: colors.inverseBlackWhiteColor
  },

  BBCIcon: {
    height: 12,
    width: 20
  },

  ReferralIcon: {
    height: 20,
    width: 20
  },

  NPSContainer: {
    alignItems: 'center'
  } as ViewStyle,

  NPSSubtitle: {
    color: colors.palette.black212,
    fontSize: 5,
    fontFamily: fonts.bold
  } as TextStyle,

  MenuItemText: {
    marginLeft: 16,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  HelpContainer: {
    justifyContent: 'flex-end',
    marginBottom: 24,
    alignItems: 'center',
    height: 75
  } as ViewStyle,

  HelpIconText: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HelpIconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24
  } as ViewStyle,

  HelpText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 8
  } as TextStyle,

  HelpArrow: {
    marginLeft: 8,
    color: colors.inverseBlackWhiteColor
  },

  AppVersionText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyCC : colors.palette.greyFC
  } as TextStyle,

  AppVersionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    marginTop: 12
  } as ViewStyle,

  AppVersionLogoContainer: {
    marginLeft: 8,
    justifyContent: 'center'
  } as ViewStyle,

  AppVersionLogo: {
    width: 30,
    height: 30
  } as ImageStyle,

  ConnectWithUs: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    marginTop: 16,
    marginHorizontal: 24
  },

  IconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    paddingBottom: 7,
    paddingTop: 14
  },

  SocialMediaIconContainer: {
    marginHorizontal: 8
  } as ViewStyle,

  SocialMediaIcon: {
    width: 30,
    height: 30
  } as ImageStyle,

  EditUsernameText: {
    fontSize: 12,
    marginRight: 4
  },

  EditUsernameIcon: {
    width: 10,
    height: 9,
    tintColor: colors.palette.white
  },

  EditUsernameContainer: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center'
  },
  MissionIcon: {
    height: 20,
    width: 20
  },
  MissionsCountContainer: {
    height: 16,
    width: 16,
    marginLeft: 4,
    borderRadius: 32,
    backgroundColor: colors.palette.redD5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  MissionsCount: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.bold
  },
  UpdateUsernameNudge: {
    position: 'absolute',
    top: 0,
    right: 10,
    backgroundColor: colors.palette.redD74,
    width: 12,
    height: 12,
    borderRadius: 6
  } as ViewStyle,
  AicIcon: {
    width: 20,
    height: 22
  },
  AicTransparentImage: {
    width: 64,
    height: 78,
    position: 'absolute',
    bottom: -26,
    right: '30%'
  },
  UserBgImageContainer: {
    paddingTop: Device.statusBarHeight + 10,
    paddingBottom: 10
  } as ImageStyle
})
