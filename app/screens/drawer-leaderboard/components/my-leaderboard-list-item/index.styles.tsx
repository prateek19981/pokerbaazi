import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    CardContainer: {
      flexDirection: 'row',
      marginHorizontal: 16,
      marginVertical: 8,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.palette.white03,
    } as ViewStyle,
    innerContainer1: {
      width: '70%',
      borderRadius: 10,
      borderBottomRightRadius: 0,
      borderBottomColor: colors.palette.black18,
      borderBottomWidth: 140,
      borderRightWidth: 40,
      borderRightColor: 'rgba(255, 0, 0, 0.05)',
    },
    titleContainer: {
      borderBottomWidth: 2,
      position: 'absolute',
      borderColor: '#202331',
      width: '100%',
      height: 45,
      justifyContent: 'flex-end',
      paddingLeft: 18,
      padding: 3,
    },
    TournamentCardContainer: { paddingTop: 15 },

    CardName: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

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
      fontSize: 14,
      lineHeight: 20,
      textAlign: 'left',
      //   left: 20,
      color: colors.inverseBlackWhiteColor,
      //   position: 'absolute',
      //   top: 20,
    } as TextStyle,

    Description: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 17,
      textAlign: 'left',
      color: isDark ? colors.palette.greyCC : colors.palette.grey70,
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
      bottom: 0,
      flexDirection: 'row',
      alignSelf: 'center',
      alignItems: 'center',
      paddingHorizontal: 10,
      backgroundColor: 'transparent',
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
      fontSize: 14,
      color: colors.palette.white,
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
      //   flexDirection: 'row',
      paddingTop: 20,
      justifyContent: 'space-evenly',
      alignItems: 'center',
      paddingLeft: '25%',
      // backgroundColor: isDark ? colors.palette.black18 : colors.palette.grayF7,
      borderTopRightRadius: 10,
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
      color: colors.inverseBlackWhiteColor,
    } as TextStyle,

    StatDataWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    durationInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.75)',
      borderRadius: 8,
      paddingHorizontal: 10,
      marginBottom: 5,
    } as ViewStyle,
    durationText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.black,
    } as TextStyle,

    StatIcon: {
      height: 16,
      width: 16,
      marginRight: 4,
    } as ImageStyle,

    CountDown: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 12,
    } as TextStyle,

    StopWatchContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      right: 0,
      left: 0,
      paddingLeft: '20%',
      backgroundColor: '#680E0E',
      borderTopRightRadius: 10,
      alignSelf: 'stretch',
    } as ViewStyle,

    DescriptionContainer: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    } as ViewStyle,
  })
