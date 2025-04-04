import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { HAND_HISTORY_LIST_PADDING_BOTTOM } from '@constants'

const DEFINED_SCALE = 12

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    FullFlex: {
      flexGrow: 1,
      backgroundColor: colors.screenBackgroundColorHigh,
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM
    } as ViewStyle,

    Container: {
      flex: 1,
      backgroundColor: colors.palette.white,
      paddingBottom: Device.insetBottom
    } as ViewStyle,

    CardContainer: {
      paddingHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: colors.cardViewBackgroundColor,
      borderBottomWidth: 0.5,
      borderColor: colors.palette.greyD3D,
      borderRadius: 16
    } as ViewStyle,

    CardContainerLastItem: {
      marginHorizontal: 16,
      paddingVertical: 16,
      backgroundColor: colors.cardViewBackgroundColor
    } as ViewStyle,

    HeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8
    } as ViewStyle,

    BodyContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    } as ViewStyle,

    ActionTextContainer: {
      justifyContent: 'center',
      height: 16,
      borderRadius: 4,
      backgroundColor: colors.palette.black3F4,
      width: 34
    } as ViewStyle,

    RITTextContainer: {
      backgroundColor: colors.palette.grey777,
      paddingHorizontal: 4
    } as ViewStyle,

    AmountWinContainer: {
      alignItems: 'flex-end'
    } as ViewStyle,

    AmountTextContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 2
    } as ViewStyle,

    HeaderText: {
      fontSize: 12,
      color: colors.inverseBlackWhiteColor,
      marginTop: 2,
      fontFamily: fonts.medium
    } as TextStyle,

    ActionText: {
      fontSize: 10,
      lineHeight: 15,
      color: colors.palette.white,
      fontFamily: fonts.regular,
      textAlign: 'center'
    } as TextStyle,

    AmountText: {
      fontSize: 11,
      color: colors.palette.green0F,
      fontFamily: fonts.medium
    } as TextStyle,

    AmountTextLoss: {
      color: colors.palette.redE85
    } as ViewStyle,

    BbInfoText: {
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 15,
      color: colors.palette.green0F
    } as TextStyle,

    BbInfoTextLoss: {
      color: colors.palette.redE85
    } as TextStyle,

    EVPotDetailsDropdownButton: {
      height: 11,
      width: 11,
      backgroundColor: colors.palette.transparent,
      borderRadius: 3,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: colors.palette.black212
    } as ViewStyle,

    PositionText: {
      fontSize: 10,
      color: colors.palette.green04,
      fontFamily: fonts.medium,
      textAlign: 'center'
    } as TextStyle,

    Arrow: {
      marginLeft: 20
    } as ViewStyle,

    RITMainCard: {
      marginBottom: 1
    } as ViewStyle,

    RITCard: {
      marginTop: 0,
      marginBottom: 1
    } as ViewStyle,

    ArrowIcon: {
      color: isDark ? colors.palette.white : colors.palette.grey9E
    } as ViewStyle,

    Icon: {
      paddingHorizontal: 2
    } as ViewStyle,

    EVBadge: {
      borderColor: isDark ? colors.palette.grey16 : colors.palette.orange32,
      borderWidth: 0.3,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.orange04,
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-end',
      marginRight: 6
    } as ViewStyle,

    EVUsed: {
      color: colors.palette.redF27,
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 12,
      paddingVertical: 2,
      paddingHorizontal: 4
    } as TextStyle,

    SummaryCardHeader: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: DEFINED_SCALE * 1.5,
      paddingBottom: 28
    } as ViewStyle,

    SummaryCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6
    } as ViewStyle,

    SummaryCardTitle: {
      alignSelf: 'center',
      fontSize: 12,
      lineHeight: 12,
      color: colors.palette.black212,
      fontFamily: fonts.semibold,
      letterSpacing: 0.018
    } as TextStyle,

    RitIcon: {
      height: 16,
      width: 16
    } as ImageStyle,

    PositionTextContainer: {
      borderRadius: 4,
      height: 16,
      marginBottom: 4,
      justifyContent: 'center',
      width: 48
    } as ViewStyle,

    OverviewHeaderCard: {
      zIndex: -1,
      alignItems: 'center'
    } as ViewStyle,

    OverviewPlayerCard: {
      zIndex: -1
    } as ViewStyle,

    SummaryMainContainer: {
      padding: 0
    } as ViewStyle,

    TotalPotContainer: {
      height: 44,
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomWidth: 0.5,
      borderBottomColor: colors.palette.greyD3D,
      alignItems: 'center',
      paddingHorizontal: 16
    } as ViewStyle,

    TotalPotText: {
      fontSize: 11,
      color: colors.palette.gre7A7,
      fontFamily: fonts.medium,
      letterSpacing: 0.017,
      textAlign: 'left'
    } as TextStyle,

    TotalPotValueContainer: {
      flexDirection: 'row',
      gap: 5
    } as ViewStyle,

    BombPotIcon: {
      height: 18,
      width: 18
    } as ImageStyle,

    TotalPotValue: {
      fontSize: 12,
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      letterSpacing: 0.018,
      textAlign: 'right'
    } as TextStyle,

    SplashInfoContainer: {
      backgroundColor: colors.palette.grey95,
      flexDirection: 'row',
      paddingVertical: 10,
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12
    } as ViewStyle,

    SplashAmount: {
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.bold,
      color: colors.palette.yellow09
    } as TextStyle,

    SplashTextHeader: {
      fontSize: 10,
      lineHeight: 14,
      borderColor: colors.palette.brown432,
      borderWidth: 0.5,
      backgroundColor: colors.palette.yellowED,
      borderRadius: 4,
      paddingHorizontal: 4,
      alignItems: 'center',
      height: 15,
      textAlign: 'center',
      color: colors.palette.brown432
    } as TextStyle,

    SplashText: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: colors.palette.yellow09
    } as TextStyle,

    AddIcon: {
      borderWidth: 1,
      borderRadius: 15,
      borderColor: colors.palette.gre7A7,
      marginHorizontal: 12,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    ActionSplashContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4
    } as ViewStyle,

    PotDetailsContainer: {
      position: 'absolute',
      top: 0,
      width: '100%',
      backgroundColor: colors.palette.greyF2,
      paddingHorizontal: 8,
      paddingVertical: 2,
      marginTop: 8,
      borderRadius: 8,
      transformOrigin: 'top'
    } as ViewStyle,

    PotDetailsRowContainer: {
      paddingVertical: 6,
      justifyContent: 'center'
    } as ViewStyle,

    PotDetailsRowBottomBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.greyD3D
    } as ViewStyle,

    PotDetailsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom: 2
    } as ViewStyle,

    PotDetailsRowContent: {
      flexDirection: 'row'
    } as ViewStyle,

    EVStatsDivider: {
      height: 13,
      width: 1,
      backgroundColor: colors.palette.grey909,
      marginHorizontal: 8,
      alignSelf: 'center'
    } as ViewStyle,

    EVStatsText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular
    } as TextStyle,

    EVPotAmountText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium
    } as TextStyle
  })
