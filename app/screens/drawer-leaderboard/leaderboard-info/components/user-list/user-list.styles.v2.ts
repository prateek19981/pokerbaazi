import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { LEADERBOARD_INFO_COLOR_CONFIG } from '@constants'

export const makeStyles = (colors: any, isDark: boolean, stake?: string) =>
  StyleSheet.create({
    FlatListContentContainer: {
      // marginBottom: 10,
    } as ViewStyle,

    CashEmptyComponent: { justifyContent: 'flex-start' },
    UserContainer: {
      flex: 1,
      borderRadius: 6,
    },
    TournamentEmptyComponent: { paddingVertical: 40 },

    TextPrimaryBlack: {
      fontSize: 14,
      color: colors.text,
      fontFamily: fonts.medium,
    } as TextStyle,

    FistItemRowContent: {
      flex: 0.4,
      height: '50%',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG?.[stake]?.userListRankContainer,
      borderTopRightRadius: 15,
      borderBottomRightRadius: 15,
    } as ViewStyle,

    SecondItemRowContent: {
      flex: 1,
      alignItems: 'center',
      marginRight: 30,
      // marginLeft: 30,
      marginLeft: 10,
      justifyContent: 'center',
    } as ViewStyle,

    ThirdItemRowContent: {
      flex: 0.5,
      marginRight: 30,
      // marginLeft: 10,
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,

    FourthItemRowContent: {
      minWidth: '22%',
      alignItems: 'center',
      paddingEnd: 2,
      justifyContent: 'flex-start',
      flexDirection: 'row',
      overflow: 'hidden',
    },

    TextParagraph: {
      fontSize: 14,
      color: colors.text,
      fontFamily: fonts.medium,
    } as TextStyle,
    VipText: {
      fontSize: 14,
      fontFamily: fonts.medium,
    } as TextStyle,

    TextPrimary: {
      fontSize: 14,
      color: colors.text,
      fontFamily: fonts.medium,
    } as TextStyle,

    TextPrimaryLevel: {
      fontSize: 14,
      color: colors.text,
      fontFamily: fonts.medium,
    } as TextStyle,
    CardContainer: {
      height: 56,
      flexDirection: 'row',
      borderRadius: 6,
      marginHorizontal: 18,
      marginVertical: 5,
    } as ViewStyle,
    UserInnerContainer: {
      flex: 1,
      flexDirection: 'row',
      borderRadius: 6,
      margin: 0.2,
      backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG?.[stake]?.userContainer || colors.transparent,
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    PrizeContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },

    PrizeCardContainer: {
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
    } as ViewStyle,

    PrizeRankText: {
      marginLeft: 8,
    } as TextStyle,

    LeaderboardBadgeIcon: {
      width: 30,
      height: 30,
      resizeMode: 'contain',
    } as ImageStyle,

    PrizeIcon: {
      width: 16,
      height: 16,
      marginRight: 5,
    },

    PrizeStructureView: {
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      borderTopWidth: 0.5,
      borderColor: isDark ? colors.palette.black27 : colors.palette.grey,
      paddingVertical: 14,
    } as ViewStyle,

    PrizeStructureText: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.white,
    } as TextStyle,

    // from leaderboard
    HeaderContentContainer: {
      marginBottom: 10,
      borderColor: colors.screenBackgroundColorLow,
      backgroundColor: colors.palette.gray22,
      flexDirection: 'row',
      paddingVertical: 8,
    } as ViewStyle,

    PrizeListHeader: {
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 38,
      paddingVertical: 5,
    } as ViewStyle,

    PrizeListTitle: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.grey9A,
    } as ViewStyle,

    RankContainer: {
      flex: 1,
      alignItems: 'center',
    } as ViewStyle,

    PlayerHeader: {
      alignItems: 'flex-start',
      marginLeft: 15,
    } as ViewStyle,

    TextCaption: {
      marginRight: 10,
      fontSize: 12,
      lineHeight: 17,
      color: colors.palette.grey9D,
      fontFamily: fonts.regular,
    } as TextStyle,

    LicTextCaption: {
      fontSize: 12,
      lineHeight: 17,
      color: colors.palette.grey9D,
      fontFamily: fonts.regular,
      marginRight: 2,
    } as TextStyle,

    Points: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 16,
      lineHeight: 23,
    } as TextStyle,

    PointsText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 15,
    } as TextStyle,

    PrizeText: {
      position: 'absolute',
      alignSelf: 'center',
      top: 60,
      color: colors.palette.white,
      fontSize: 14,
      textAlign: 'right',
      lineHeight: 20,
    } as TextStyle,

    TopWinnerView: {
      flexDirection: 'row',
      paddingBottom: 20,
      marginHorizontal: 5,
    } as ViewStyle,

    LicTopWinnerView: {
      flexDirection: 'row',
      paddingBottom: 20,
      marginHorizontal: 5,
      justifyContent: 'space-around',
    } as ViewStyle,

    WinnerName: {
      fontSize: 14,
      textAlign: 'center',
      lineHeight: 20,
      fontFamily: fonts.medium,
      color: colors.inverseBlackWhiteColor,
      paddingVertical: 2,
      paddingHorizontal: 10,
      backgroundColor: isDark ? colors.palette.black41 : colors.palette.transparent,
    } as TextStyle,

    TopWinnerPoints: {
      position: 'absolute',
      top: 110,
      alignSelf: 'center',
      alignItems: 'center',
    } as ViewStyle,

    BadgeView: {
      marginTop: 6,
    } as ViewStyle,

    LicBadgeView: {
      marginTop: 6,
      alignItems: 'center',
    } as ViewStyle,

    Badge: {
      alignSelf: 'center',
    } as ViewStyle,

    BadgeInnerView: {
      flex: 1,
      top: 40,
    } as ViewStyle,

    BadgeTopWinner: {
      flex: 1,
      alignSelf: 'flex-start',
      alignItems: 'center',
    } as ViewStyle,

    WinnerTopContainer: {
      marginTop: 9,
      justifyContent: 'center',
      marginBottom: 52,
    } as ViewStyle,

    MR10: {
      marginRight: 10,
    },

    ML20: {
      marginLeft: -20,
    },

    ErrorMessageImageSize: {
      height: 72,
      width: 72,
    } as ViewStyle,
    ErrorDetailText: {
      fontFamily: fonts.medium,
      fontSize: 18,
      color: colors.text
    } as TextStyle,
    ErrorButton: {
      marginTop: 20,
      paddingVertical: 10,
      paddingHorizontal: 20,
      backgroundColor: colors.palette.green04,
      borderRadius: 4,
    } as TextStyle,
    ErrorInfoText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.text
    } as TextStyle,

    PodiumBackground: {
      justifyContent: 'center',
      paddingBottom: 34,
      marginBottom: 10,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    } as ViewStyle,

    PodiumContainer: {
      marginTop: 10,
      flexDirection: 'row',
      paddingBottom: 20,
      marginHorizontal: 5,
    } as ViewStyle,

    PodiumPoint: {
      textAlign: 'right',
      alignSelf: 'center',
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.medium,
      fontSize: 12,
      lineHeight: 15,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 20,
      backgroundColor: colors.inverseWhiteBlackColor,
    } as TextStyle,

    PodiumMedal: {
      height: 127,
      width: 77,
      alignSelf: 'center',
      marginBottom: 3,
    } as TextStyle,

    PodiumPrize: {
      alignSelf: 'center',
      fontFamily: fonts.medium,
      fontSize: 14,
      textAlign: 'center',
      lineHeight: 20,
    } as TextStyle,
    Flex: { flex: 1 },
    ErrorContainer: {
      paddingTop: 20,
    },
    LICContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.grey066,
      position: 'absolute',
      top: 0,
      width: '100%',
      height: 35,
      paddingHorizontal: 16,
    },
    LICImage96: {
      width: 96,
      height: 96,
    },
    LICImage112: {
      width: 112,
      height: 112,
    },
    InsuranceImage: {
      width: 24,
      height: 24,
      marginRight: 6,
    },
    QuestionImage: {
      width: 12,
      height: 12,
    },

    LICText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.text,
    },
    LICSubText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: isDark ? colors.palette.greyCC : colors.palette.grey777,
    },
    LICWinnerSide: {
      top: 50,
    },
    LICPrizeText: {
      fontSize: 14,
      fontFamily: fonts.medium,
    },
    LICFirstPlacePrizeText: {
      color: colors.palette.yellowA6,
    },
    LICSecondPlacePrizeText: {
      marginTop: 9,
      color: colors.palette.grey58,
    },
    LICThirdPlacePrizeText: {
      marginTop: 9,
      color: colors.palette.brown99,
    },
    LICScoreText: {
      fontSize: 10,
      color: colors.palette.grey57,
    },
    ScoreBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 8,
    },
    LiveLottieStyle: {
      marginRight: 10,
      height: 40
    },
    CoinsContainer: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    TooltipContainer: {
      width: 230,
    },
    TooltipText: {
      fontSize: 11,
      color: colors.palette.black18
    },
    VipRankBackdrop: {
      position: 'absolute',
      zIndex: -1
    }
  })
