import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { STAKES_COLOR_CONFIG } from '@constants'

const BADGE_HEIGHT = 55 * Device.tableScale
const BADGE_WIDTH = BADGE_HEIGHT * (43 / 55)

export const makeStyles = (colors: any, stake: string, cardHeight = 134) =>
  StyleSheet.create({
    CardContainer: {
      flexDirection: 'row',
      borderRadius: 16,
      backgroundColor: colors.palette.white,
      height: cardHeight,
      width: '100%',
      elevation: 5,
      marginBottom: 14,
      shadowColor: colors.palette.shadowColor,
      shadowOpacity: 0.2,
      shadowOffset: {
        height: 2,
        width: 1,
      },
      shadowRadius: 4,
    },
    innerContainer1: {
      width: cardHeight === 137 ? '57%' : '58%',
      zIndex: 999,
    },
    TopLeftContainer: {
      height: 40,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomColor: colors.palette.greyF9C,
      borderBottomWidth: 0.5,
    },
    PaddedTopLeftContainer: {
      height: cardHeight / 2,
      paddingTop: 16,
      paddingBottom: 7,
    },
    BottomLeftContainer: {
      flex: 1,
      paddingLeft: 17,
      paddingRight: 10,
      justifyContent: 'center',
    },
    Title: {
      fontFamily: fonts.medium,
      fontSize: 14 * Device.tableScale,
      color: colors.palette.greyF9C,
      fontWeight: '500',
      lineHeight: 17 * Device.tableScale,
      textAlignVertical: 'center',
    } as TextStyle,
    RightContainer: {
      width: '45%',
      height: cardHeight,
      backgroundColor: STAKES_COLOR_CONFIG[stake].primaryColor,
      borderTopLeftRadius: 0,
    },
    TopRightContainer: {
      height: cardHeight / 2,
      borderTopRightRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    BottomRightContainer: {
      height: cardHeight / 2,
      borderBottomRightRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    BottomOverlay: {
      height: cardHeight / 2,
      width: '100%',
      backgroundColor: colors.palette.black05,
      position: 'absolute',
      top: 0,
    },
    Triangle: {
      width: 0,
      height: 0,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 0,
      borderRightWidth: 20,
      borderBottomWidth: cardHeight,
      left: 0,
      borderLeftColor: colors.palette.transparent,
      borderRightColor: colors.palette.transparent,
      borderBottomColor: colors.palette.white,
      position: 'absolute',
      zIndex: 10,
    },
    TooltipIcon: {
      marginLeft: 3,
    },
    TooltipText: {
      color: colors.palette.white,
      fontSize: 10 * Device.tableScale,
    },
    ToolTipContainerStyle: {
      width: 'auto',
    },
    BadgeContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'flex-end',
      borderTopRightRadius: 16,
    } as ViewStyle,
    Badge: {
      height: BADGE_HEIGHT,
      width: BADGE_WIDTH,
      marginTop: -7,
      alignItems: 'center',
      paddingTop: 8,
      paddingLeft: 6.5,
    } as ImageStyle,
    BadgeRank: {
      height: 17 * Device.tableScale,
      width: 46,
      paddingVertical: 2.5,
      backgroundColor: colors.palette.greyD9,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopRightRadius: 16,
    } as ViewStyle,
    Rank: {
      color: colors.palette.white,
      fontSize: 14 * Device.tableScale,
    } as TextStyle,
    MyRank: {
      color: colors.palette.blue08,
      fontSize: 9 * Device.tableScale,
      lineHeight: 12,
      letterSpacing: 0.113,
    } as TextStyle,
    BottomRestContainer: {
      alignItems: 'center',
      flex: 1,
      paddingTop: 3,
      paddingBottom: 35,
      paddingLeft: Device.horizontalScale(25),
    } as ViewStyle,
    VerticalCenter: {
      justifyContent: 'center',
    } as ViewStyle,
    Stopwatch: {
      fontSize: 18,
      color: colors.palette.white,
    } as ImageStyle,
    StopwatchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    EndsIn: {
      marginLeft: 2,
      fontSize: 10 * Device.tableScale,
      color: colors.palette.whiteEA,
    } as TextStyle,
    Interval: {
      height: 20,
      borderRadius: 24,
      paddingHorizontal: 10,
      backgroundColor: colors.palette.white75,
      justifyContent: 'center',
      marginTop: 3,
    } as ViewStyle,
    IntervalText: {
      fontSize: 10 * Device.tableScale,
      color: colors.palette.blue04,
    } as TextStyle,
    Button: {
      height: 35,
      width: '100%',
      position: 'absolute',
      bottom: 0,
      borderBottomRightRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.green0F,
      flexDirection: 'row',
      paddingLeft: Device.horizontalScale(25),
    } as ViewStyle,
    ButtonText: {
      color: colors.palette.white,
      fontSize: 14 * Device.tableScale,
      letterSpacing: 0.035,
      lineHeight: 16,
    } as TextStyle,
    ForwardArrow: {
      color: colors.palette.white,
      fontSize: 13 * Device.tableScale,
    } as TextStyle,
    Row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,
    Col: {} as ViewStyle,
    Wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    Icon: {
      height: 14.82,
      width: 15.68,
      marginRight: 4,
    } as ImageStyle,
    Icon3: {
      height: 20,
      width: 20,
      marginRight: 4,
    } as ImageStyle,
    Icon2: {
      height: 19,
      width: 19,
      marginRight: 3,
    } as ImageStyle,
    Heading1: {
      fontSize: 10 * Device.tableScale,
      color: colors.palette.black80,
    } as TextStyle,
    Amount: {
      fontSize: 18 * Device.tableScale,
      color: colors.palette.greyF9C,
    } as TextStyle,
    MarginB10: {
      marginBottom: 10,
    } as ViewStyle,
    Prize: {
      fontSize: 16 * Device.tableScale,
      color: colors.palette.yellowE8,
    } as TextStyle,
  })
