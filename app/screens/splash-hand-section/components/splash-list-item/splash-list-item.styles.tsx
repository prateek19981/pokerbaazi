import { Platform, StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
// TODO: REVISIT THE STYLES
export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      width: Device.screenWidth,
      marginVertical: 3,
    } as ViewStyle,

    BiggestSplashContainer: {
      paddingTop: 16,
      paddingBottom: 10,
      backgroundColor: colors.palette.brownFFF,
    } as ViewStyle,

    SplashItemContainer: {
      marginVertical: 5,
      backgroundColor: colors.cardViewBackgroundColor,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
      borderRadius: 16,
      borderCurve: 'continuous',
      marginHorizontal: 16,
    } as ViewStyle,

    BiggestSplashItemContainer: {
      marginTop: 14,
      backgroundColor: colors.palette.brownC01,
    } as ViewStyle,

    BiggestSplashHeadingContainer: {
      marginLeft: 20
    } as ViewStyle,

    BiggestSplashHeadingText: {
      color: colors.palette.black212,
      ...Platform.select({
        ios: {
          fontWeight: '600',
        },
        android: {
          fontWeight: '700',
        },
        default: {
          fontWeight: '600',
        }
      }),
      fontSize: 14,
    } as TextStyle,

    GameTagAndStakeContainer: {
      marginVertical: 12,
      marginHorizontal: 16,
      flexDirection: "row",
      justifyContent: "space-between",
    } as ViewStyle,

    GameTypeBadge: {
      zIndex: 1,
      minWidth: 40,
      paddingHorizontal: 8,
      justifyContent: 'center',
      borderRadius: 2,
    } as ViewStyle,

    GameTypeBadgeText: {
      textAlign: 'center',
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
    } as TextStyle,

    StakesContainer: {
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
      padding: 2,
      alignSelf: 'flex-start',
    } as ViewStyle,

    RupeeCoinImage: {
      height: 14,
      width: 14,
      marginRight: 4,
    } as ImageStyle,

    StakesTextContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 2,
    } as ViewStyle,

    StakesText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 12,
      textAlign: 'right',
      letterSpacing: 0.005,
    } as TextStyle,

    BiggestSplashStakesText: {
      color: colors.palette.greyF2
    } as ViewStyle,

    DashedLineContainer: {
      alignItems: 'center',
      flexDirection: "row",
      marginHorizontal: 16,
      overflow: 'hidden'
    } as ViewStyle,

    DashedText: {
      color: colors.palette.greyD0,
      marginHorizontal: 16,
      lineHeight: 8,
    } as TextStyle,

    VerticalDashContainer: {
    },

    VerticalDash: {
      borderStyle: 'dashed',
      borderWidth: 0.1,
      backgroundColor: colors.palette.greyE9E,
      ...Platform.select({
        ios: {
          width: 0.8,
        },
        android: {
          width: 1,
        },
        default: {
          width: 0.8
        }
      }),
      height: 24,
      marginVertical: 4
    },

    BiggestSplashDashText: {
      color: colors.palette.brownD01
    } as TextStyle,

    BiggestSplashVerticalDash: {
      backgroundColor: colors.palette.brownD01
    },

    SplashInfoContainer: {
      flex: 1,
      flexDirection: "row",
      marginTop: 6,
      marginBottom: 13,
      marginHorizontal: 16,
      justifyContent: 'space-between',
    } as ViewStyle,

    UserIconAndInfoContainer: {
      width: '55%',
      flexDirection: "row",
    } as ViewStyle,

    UserIconContainer: {
      marginRight: 8
    } as ViewStyle,

    AvatarIcon: {
      height: 40,
      width: 40,
    },

    UserInfoContainer: {
      flex: 1,
      marginVertical: 4,
    } as ViewStyle,

    UserNameAndMoreContainer: {
      flex: 1,
      flexDirection: "row",
    } as ViewStyle,

    UserNameContainer: {
      flexShrink: 1,
      alignSelf: "flex-start",
    } as ViewStyle,

    UserNameText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 14.52,
      flexShrink: 1,
    } as TextStyle,

    BiggestSplashUserNameText: {
      color: colors.palette.greyD3D
    } as TextStyle,

    MorePlayersContainer: {
      height: 15,
      borderRadius: 10,
      borderWidth: 0.7,
      flexShrink: 0,
      backgroundColor: colors.palette.blueF4,
      borderColor: colors.palette.blue67,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 5,
      paddingHorizontal: 3,
    } as ViewStyle,

    MorePlayerText: {
      color: colors.palette.blue67,
      fontSize: 9,
      fontWeight: '400'
    } as TextStyle,

    HandTimeContainer: {
      justifyContent: "center",
    } as ViewStyle,

    HandTimeText: {
      color: colors.palette.grey909,
      fontSize: 10,
      fontWeight: '400',
      lineHeight: 12,
    } as TextStyle,

    BiggestSplashHandTimeText: {
      color: colors.palette.grayBE,
    } as TextStyle,

    SplashAmtContainer: {
      justifyContent: "center",
    } as ViewStyle,

    AmtContainer: {
      flexDirection: 'row',
      justifyContent: "flex-end",
    } as ViewStyle,

    SplashAmountText: {
      color: colors.palette.black212,
      fontSize: 18,
      fontWeight: '700',
      lineHeight: 18,
      textAlign: 'right',
    } as TextStyle,

    MegaSplashAmountText: {
      color: colors.palette.brown04,
      fontSize: 18,
      fontWeight: '700',
      lineHeight: 18,
      textAlign: 'right',
    } as TextStyle,

    BiggestSplashAmountText: {
      color: colors.palette.yellow72
    } as TextStyle,

    SplashText: {
      color: colors.palette.black80,
      fontSize: 12,
      fontWeight: '500',
      lineHeight: 12,
      textAlign: 'right',
    } as TextStyle,

    MegaSplashText: {
      color: colors.palette.brown04,
    } as TextStyle,

    BiggestSplashText: {
      color: colors.palette.yellow54,
    } as TextStyle,

    SplashOrMegaSplashContainer: {
      justifyContent: "center",
      alignItems: "flex-end",
    } as ViewStyle,

    ActionsContainer: {
      flexDirection: "row",
      alignItems:'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.grayF9,
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      borderCurve: 'continuous',
      paddingVertical: 1,
    } as ViewStyle,

    BiggestSplashActionContainer: {
      backgroundColor: colors.palette.yellow09,
    } as ViewStyle,

    ShareContainer: {
      width: "50%",
      alignItems: "center",
      justifyContent: "center",
    } as ViewStyle,

    ShareIconTextContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    } as ViewStyle,

    ShareIconContainer: {
      justifyContent: "center",
      alignItems: "center",
    } as ViewStyle,

    ShareTextContainer: {
      justifyContent: "center",
      alignItems: "center",
      paddingTop: 2,
      marginLeft: 5,
    } as ViewStyle,

    HandReplayContainer: {
      width: "50%",
      justifyContent: "center"
    } as ViewStyle,

    HandReplayIconTextContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    } as ViewStyle,

    HandReplayIconContainer: {
      justifyContent: "center",
      alignItems: "center"
    } as ViewStyle,

    HandReplayTextContainer: {
      justifyContent: "center",
      alignItems: "center",
      paddingTop: 2,
      marginLeft: 5
    } as ViewStyle,

    PlayButton: {
      height: 18,
      aspectRatio: 1,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.blueFD5,
      paddingLeft: 2,
    },

    ActionItemText: {
      color: colors.palette.blue04,
      fontSize: 13,
      fontWeight: '500',
      lineHeight: 13,
    } as TextStyle,

    BiggestSplashActionItemText: {
      color: colors.palette.greyF2
    } as TextStyle,
  })
