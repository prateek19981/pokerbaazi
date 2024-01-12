import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { STAKES_COLOR_CONFIG } from '@constants'

const CARD_HEIGHT = 96
const CONTAINER_HEIGHT = CARD_HEIGHT / 2
const BADGE_HEIGHT = 42 * Device.tableScale
const BADGE_WIDTH = BADGE_HEIGHT * (43 / 55)

export const makeStyles = (colors: any, stake: string) =>
  StyleSheet.create({
    CardContainer: {
      flexDirection: 'row',
      marginRight: 16,
      borderRadius: 10,
      backgroundColor: colors.palette.white,
      height: CARD_HEIGHT,
      width: Device.screenWidth - 150,
      elevation: 5,
      shadowColor: colors.palette.shadowColor,
      shadowOpacity: 0.3,
      shadowOffset: {
        height: 0,
        width: 0,
      },
      shadowRadius: 2,
    },
    innerContainer1: {
      width: '60%',
      borderRadius: 10,
      zIndex: 999,
    },
    TopLeftContainer: {
      height: CONTAINER_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomColor: colors.palette.greyF9C,
      borderBottomWidth: 0.5,
    },

    BottomLeftContainer: {
      height: CONTAINER_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },

    BottomLeftPrizePoolContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    UpcomingInfoContainer: {
      height: CONTAINER_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '95%',
    },

    PrizePoolContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingLeft: 12,
    },

    PrizePoolImage: {
      height: 12,
      width: 12,
    },

    PrizePoolText: {
      fontSize: 14 * Device.tableScale,
      color: colors.palette.yellowE8,
      marginLeft: 4,
    },

    CardNameText: {
      fontFamily: fonts.medium,
      fontSize: 11 * Device.tableScale,
      color: colors.palette.greyF9C,
      lineHeight: 15 * Device.tableScale,
      textAlignVertical: 'center',
    } as TextStyle,

    RightContainer: {
      width: '45%',
      height: CARD_HEIGHT,
      borderRadius: 10,
      backgroundColor: STAKES_COLOR_CONFIG[stake].primaryColor,
      borderTopLeftRadius: 0,
    },

    TopRightContainer: {
      height: CONTAINER_HEIGHT,
      borderTopRightRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      paddingLeft: 16,
    },

    BadgeContainer: {
      position: 'absolute',
      flexDirection: 'row',
      borderTopRightRadius: 16,
      right: 0,
      top: -2,
    } as ViewStyle,

    Badge: {
      height: BADGE_HEIGHT,
      width: BADGE_WIDTH,
      marginTop: 0,
      alignItems: 'center',
      paddingTop: 5,
      paddingLeft: 6.5,
      top: -4,
    } as ImageStyle,

    BadgeRank: {
      height: 17 * Device.tableScale,
      width: 55,
      paddingVertical: 2.5,
      backgroundColor: colors.palette.greyD9,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopRightRadius: 10,
    } as ViewStyle,

    MyCoinsContainer: {
      position: 'absolute',
      bottom: 3,
      right: 10,
    },

    MyCoinsTitle: {
      fontSize: 7 * Device.tableScale,
      color: colors.palette.white,
      lineHeight: 10
    },

    MyCoins: {
      fontSize: 12 * Device.tableScale,
      color: colors.palette.white,
      lineHeight: 13,
    },

    CoinIcon: {
      height: 16,
      width: 16,
      marginLeft: -3,
    },

    BottomRightContainer: {
      height: CONTAINER_HEIGHT,
      borderBottomRightRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },

    BottomOverlay: {
      height: CONTAINER_HEIGHT,
      width: '100%',
      backgroundColor: colors.palette.black05,
      position: 'absolute',
      top: 0,
      borderBottomRightRadius: 10,
    },

    Rank: {
      color: colors.palette.white,
      fontSize: 12 * Device.tableScale,
    } as TextStyle,

    MyRank: {
      color: colors.palette.blue08,
      fontSize: 9 * Device.tableScale,
      lineHeight: 12,
      letterSpacing: 0.113,
    } as TextStyle,

    Stopwatch: {
      fontSize: 18,
      color: colors.palette.white,
    },

    Time: {
      fontSize: 8 * Device.tableScale,
      color: colors.palette.whiteEA,
      marginTop: 2,
    },

    MyWinningsText: {
      color: colors.palette.grayBE,
      fontSize: 8 * Device.tableScale,
      lineHeight: 9.5,
      textAlign: 'left',
    },

    MyWinningContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 2,
    },

    MyWinningIconContainer: {
      height: 16,
      width: 16,
      borderRadius: 8,
      backgroundColor: colors.palette.greyD9,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 4,
    },

    CashIcon: {
      height: 9,
      width: 9,
    },

    MyWinningsAmount: {
      fontSize: 14 * Device.tableScale,
      color: colors.palette.white,
    },

    triangle: {
      width: 0,
      height: 0,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 0,
      borderRightWidth: 20,
      borderBottomWidth: CARD_HEIGHT,
      left: 0,
      borderLeftColor: colors.palette.transparent,
      borderRightColor: colors.palette.transparent,
      borderBottomColor: colors.palette.white,
      position: 'absolute',
      zIndex: 10,
    },

    TournamentCardContainer: {
      paddingTop: 15,
    },

    TooltipIcon: {
      paddingHorizontal: 3,
    },

    TooltipText: {
      color: colors.palette.white,
      fontSize: 10 * Device.tableScale,
    },

    ToolTipContainerStyle: {
      width: 'auto',
    },
  })
