import { ImageStyle, StyleSheet, StyleSheetProperties, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { STAKES_COLOR_CONFIG } from '@constants'

export const makeStyles = (colors: any, stake: string) =>
  StyleSheet.create({
    GradientContainer: {
      marginHorizontal: 16,
      marginVertical: 15,
      borderRadius: 10,
      shadowRadius: 2,
      backgroundColor: colors.palette.transparent,
    } as ViewStyle,
    CardContainer: {
      flexDirection: 'row',
      marginHorizontal: 16,
      marginVertical: 12,
      borderRadius: 10,
      shadowRadius: 2,
      backgroundColor: colors.palette.transparent,
    } as ViewStyle,
    innerContainer1: {
      width: '70%',
      borderRadius: 10,
      borderBottomRightRadius: 0,
      borderBottomWidth: 141,
      borderRightWidth: 40,
      borderRightColor: colors.palette.almostTransparent,
      borderBottomColor: colors.palette.black18,
    },
    TitleContainer: {
      position: 'absolute',
      width: '100%',
      height: 45,
      paddingTop: 18,
      paddingLeft: 18,
      padding: 3,
      zIndex: 10,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },

    TournamentCardContainer: {
      paddingTop: 15
    },

    CardName: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    TooltipIcon: {
      paddingHorizontal: 3,
    },

    MotivationTextContainer: {
      position: 'absolute',
      right: 0,
      paddingHorizontal: 5,
      borderBottomLeftRadius: 5,
      borderTopRightRadius: 5,
      backgroundColor: colors.palette.lightblue10,
    } as TextStyle,

    MotivationText: {
      color: colors.palette.lightblue,
      fontFamily: fonts.medium,
      fontSize: 11,
    } as TextStyle,

    CardNameText: {
      fontFamily: fonts.medium,
      fontSize: 12,
      lineHeight: 20,
      textAlign: 'left',
      color: colors.text,
      textAlignVertical: 'center',
    } as TextStyle,

    Description: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 17,
      textAlign: 'left',
      color: colors.palette.greyCC,
      marginLeft: 8,
      marginTop: 4,
    } as TextStyle,

    ValueText: {
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 20,
      textAlign: 'left',
      color: colors.inverseBlackWhiteColor,
    } as TextStyle,

    PrizeText: {
      color: colors.palette.yellowE8,
    } as TextStyle,

    ItemText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 15,
      textAlign: 'center',
      color: colors.palette.grey70,
    } as TextStyle,

    ValueConatiner: {
      justifyContent: 'space-around',
      flexDirection: 'row',
      marginTop: 30,
    } as ViewStyle,

    CashValueContainer: {
      flexDirection: 'row',
      height: 32,
      marginTop: 14,
      alignItems: 'center',
      borderBottomRightRadius: 8,
      borderBottomLeftRadius: 8,
    } as ViewStyle,

    ItemContainer: {
      flexDirection: 'row',
      alignSelf: 'center',
      alignItems: 'center',
    } as ViewStyle,

    CashItemContainer: {
      position: 'absolute',
      top: 120,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      backgroundColor: colors.palette.transparent,
      borderBottomLeftRadius: 10,
      zIndex: 2,
    } as ViewStyle,

    EmptyList: {
      justifyContent: 'center',
      alignItems: 'center',
      width: Device.screenWidth,
      position: 'absolute',
    } as ViewStyle,

    GameTypeBadge: {
      minWidth: 64,
      minHeight: 20,
      position: 'absolute',
      top: -10,
      left: 14,
      borderRadius: 2,
      overflow: 'hidden',
      elevation: 1000,
      zIndex: 2,
    } as ViewStyle,

    GameTypeBadgeText: {
      lineHeight: 19,
      textAlign: 'center',
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
    } as TextStyle,

    ActiveTextContainer: {
      flex: 0.5,
      borderTopLeftRadius: 8,
      borderBottomRightRadius: 8,
      paddingHorizontal: 10,
      paddingLeft: '45%',
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,

    ActiveText: {
      fontSize: 12,
      color: colors.palette.white,
      fontFamily: fonts.regular
    } as TextStyle,

    Arrow: {
      borderColor: colors.palette.white,
      borderTopWidth: 0,
      borderRightWidth: 1,
      borderBottomWidth: 1,
      borderLeftWidth: 0,
      padding: 3,
      transform: [{ rotate: '-45deg' }],
    } as TextStyle,

    ArrowWrapper: {
      justifyContent: 'center',
    } as ViewStyle,

    ArrowPosition: {
      top: 2,
      bottom: 5,
      left: 5,
      right: 5,
    },

    InActiveArrow: {
      marginLeft: 'auto',
      marginRight: 13,
    },

    PB: {
      paddingBottom: 20,
    },

    InfoContainer: {
      height: 100,
      width: '100%',
      position: 'absolute',
      top: 25,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignSelf: 'stretch',
      alignItems: 'center',
    } as ViewStyle,
    rankContainer: {
      flex: 1.5,
      paddingTop: 20,
      justifyContent: 'space-evenly',
      alignItems: 'center',
      paddingLeft: '25%',
      borderTopRightRadius: 10,
      overflow: 'hidden'
    } as ViewStyle,

    StatDescriptionText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.white,
      // paddingVertical: 5,
    } as TextStyle,

    StatText: {
      fontFamily: fonts.regular,
      fontSize: 18,
      color: colors.text,
    } as TextStyle,

    StatDataWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    durationInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.white75,
      borderRadius: 8,
      paddingHorizontal: 10,
      marginBottom: 5,
      height: 18,
    } as ViewStyle,
    paidPlacesContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 10,
      height: 18,
      paddingRight: 8,
      position: 'absolute',
      top: 120,
      right: 10,
      borderWidth: 0.5,
      marginBottom: 3,
      borderColor: colors.palette.gold6F,
    } as ViewStyle,
    durationText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.black,
    } as TextStyle,
    PaidPlacesText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.white,
    } as TextStyle,

    StatIcon: {
      height: 16,
      width: 16,
      marginRight: 4,
    } as ImageStyle,
    VipCountDown: {
      color: colors.palette.black,
      fontFamily: fonts.medium,
      fontSize: 12,
      paddingVertical: 2
    } as TextStyle,
    CountDown: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 12,
      paddingVertical: 2
    } as TextStyle,

    StopWatchContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      right: 0,
      left: 0,
      paddingLeft: '20%',
      backgroundColor: STAKES_COLOR_CONFIG[stake]?.backgroundColor,
      borderTopRightRadius: 10,
      alignSelf: 'stretch',
      overflow: 'hidden',
    } as ViewStyle,

    DescriptionContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    } as ViewStyle,
    ShadowMask: {
      height: 60,
      width: '100%',
      position: 'absolute',
      borderBottomColor: colors.palette.black18,
      borderRightWidth: 40,
      borderBottomWidth: 140,
      borderRightColor: colors.palette.transparent,
      opacity: 0.6,
      borderRadius: 10,
      overflow: 'hidden',
    },
    SmallCupContainer: {
      backgroundColor: colors.palette.greyE6B,
      borderRadius: 10,
    },
    RupeeContainer: {
      backgroundColor: colors.transparent,
      borderRadius: 10,
      width: 18,
      height: 18,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.palette.gold6F,
    },
    RupeeText: {
      color: colors.palette.green65,
      paddingLeft: 4,
      lineHeight: 18,
    },
    RightComponent: {
      right: 0,
      position: 'absolute',
      height: 140,
      width: '50%',
      borderRadius: 10,
    },
    VipBorderAnimated: {
      height: 143,
      width: '72%',
      transform: [{ translateY: -1 }, { translateX: -1 }],
      position: 'absolute',
      borderRadius: 10,
    },
    VipGradientBorder: {
      flex: 1,
      borderRadius: 10,
    },
    VipBorderChild: {
      flex: 1,
      backgroundColor: colors.palette.black24,
      margin: 4,
    },
    TitleBottomBorder: {
      width: '100%',
      position: 'absolute',
      bottom: 0,
      height: 2
    },
    VipTitleBottomBorder: {
      width: '100%',
      position: 'absolute',
      bottom: 0,
      height: 1
    },
    VipBackDrop: {
      position: 'absolute',
      top: 1,
      right: 0
    },
    ToolTipContainerStyle: {
      width: 'auto'
    }
  })
