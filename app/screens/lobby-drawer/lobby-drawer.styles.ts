import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white, // Should match the color of StausBar icons
  } as ViewStyle,

  Divider: {
    height: 0.5,
  } as ViewStyle,

  UserInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 22 + Device.insetTop,
    paddingBottom: 18,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  AvatarImage: {
    width: 48,
    height: 48,
    marginLeft: 16,
    marginRight: 8,
    borderWidth: 2,
    borderColor: colors.palette.white86
  } as ImageStyle,

  UserDetails: {
    flex: 1,
    flexDirection: 'column',
    marginRight: 10
  } as ViewStyle,

  UserNickname: {
    marginLeft: 8,
    color: colors.palette.white,
  } as ViewStyle,

  UserLevel: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  UserLevelIcon: {
    width: 34,
    height: 26,
    marginLeft: 2,
  } as ImageStyle,

  BugIcon: {
    width: 48,
    height: 48,
    marginLeft: 2,
  } as ImageStyle,

  UserLevelText: {
    marginLeft: 0,
    color: colors.palette.white,
  } as TextStyle,

  ProfileArrow: {
    alignItems: 'flex-end',
    marginRight: 24,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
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
    color: colors.inverseBlackWhiteColor,
  },

  MenuItemText: {
    marginLeft: 16,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  HelpContainer: {
    justifyContent: 'flex-end',
    marginBottom: 24,
    alignItems: 'center',
    height: 75,
    // backgroundColor: colors.palette.white
  } as ViewStyle,

  HelpIconText: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  HelpIconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
  } as ViewStyle,

  HelpText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 8,
  } as TextStyle,

  HelpArrow: {
    marginLeft: 8,
    color: colors.inverseBlackWhiteColor,
  },

  AppVersionText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyCC : colors.palette.greyFC,
  } as TextStyle,

  AppVersionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    marginTop: 12,
  } as ViewStyle,

  AppVersionLogoContainer: {
    marginLeft: 8,
    justifyContent: 'center',
  } as ViewStyle,

  AppVersionLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  } as ImageStyle,

  ConnectWithUs: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    marginTop: 16,
    marginHorizontal: 24
  },

  IconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    flexWrap: "wrap",
    marginHorizontal: 16,
    paddingBottom: 7,
    paddingTop: 14,
  },

  SocialMediaIconContainer: {
    marginHorizontal: 8,
  } as ViewStyle,

  SocialMediaIcon: {
    width: 30,
    height: 30,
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

  PersonalisedTileContainer: {
    height: 56,
    borderRadius: 8,
    margin: 5,
    marginLeft: 22,
  },
  PersonalisedTileBackground: {
    flexDirection: 'row',
    height: 56,
    alignContent: 'space-between',
  },
  RightArrowIcon: {
    marginLeft: 12,
    height: 18,
    width: 20,
    marginTop: 10,
  },
  TargetIcon: {
    height: 55,
    width: 70,
  },
  TargetIconContainer: {
    height: 56,
    width: 56,
    marginTop: 5
  },
  HeaderText: {
    marginLeft: 5,
    paddingBottom: 5,
    marginTop: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  DescriptionText: {
    marginLeft: 5,
    color: colors.palette.whiteEA,
    fontFamily: fonts.regular,
    fontSize: 11,
    textTransform: 'capitalize',
  },
})
