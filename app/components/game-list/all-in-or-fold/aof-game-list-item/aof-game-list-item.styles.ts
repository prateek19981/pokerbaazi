import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { CARD_BORDER_RADIUS, CARD_HEIGHT, CARD_MARGIN_HORIZONTAL } from '../../cash-games/cash-game-list-item/cash-game-list-item.styles'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      borderRadius: CARD_BORDER_RADIUS,
      borderCurve: 'continuous',
      height: CARD_HEIGHT,
      marginHorizontal: CARD_MARGIN_HORIZONTAL,
      marginVertical: 12,
      backgroundColor: colors.cardViewBackgroundColor,
      flexDirection: 'column',
    } as ViewStyle,

    SuperVIPCardView: {
      borderWidth: 1,
      borderColor: colors.palette.yellow232,
      backgroundColor: isDark ? colors.palette.black1C : colors.palette.orangeF4,
    } as ViewStyle,

    PlaceholderGameTypeBadge: {
      width: 75,
      height: 20,
      minWidth: 64,
      position: 'absolute',
      top: -9,
      left: 16,
      borderRadius: 2,
      borderCurve: 'continuous',
    } as ViewStyle,

    GameTypeBadgeBack: {
      position: 'absolute',
      width: 'auto',
      height: 'auto',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    } as ViewStyle,

    GameTypeBadge: {
      minWidth: 64,
      minHeight: 20,
      position: 'absolute',
      top: -8,
      left: 10,
      borderRadius: 4,
      borderCurve: 'continuous',
      overflow: 'hidden',
      elevation: 1000,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    AofTag: {
      width: 55,
      height: 17,
      position: 'absolute',
      overflow: 'hidden',
      elevation: 1000,
      top: -8,
      right: 10,
    },

    GameTypeBadgeSuperHoldem: {
      minWidth: 90,
    } as ViewStyle,

    DetailsContainer: {

    } as ViewStyle,

    ContentContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      width: '100%',
      height: CARD_HEIGHT,
      overflow: 'visible',
    } as ViewStyle,

    TopContent: {
      width: 100,
    } as ViewStyle,

    MiddleContent: {
      width: 60,
    } as ViewStyle,

    BottomContent: {
      width: 80,
    } as ViewStyle,

    GameTypeBadgeText: {
      textAlign: 'center',
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
      textTransform: 'uppercase'
    } as TextStyle,

    PlaceholderContent: {
      width: 50,
      height: 20,
    } as ViewStyle,

    ContentIconContainer: {
      position: 'absolute',
      opacity: 0.9,
      top: 9,
      left: 0,
    } as ViewStyle,

    ContentIcon: {
      width: 14,
      height: 14,
    } as ImageStyle,

    ContentIconSvg: {
      width: 14,
      height: 14,
    } as ImageStyle,

    ContentValue: {
      paddingLeft: 20,
      fontSize: 16,
      lineHeight: 32,
      fontFamily: fonts.medium,
      opacity: 0.9,
      color: isDark ? colors.palette.white : colors.palette.black27,
    } as TextStyle,

    ShimmerValuePlaceholder: {
      marginLeft: 20,
      height: 16,
      width: 30,
      marginVertical: 8,
      borderRadius: 100,
      borderCurve: 'continuous',
    } as ViewStyle,

    ContentValueTag: {
      paddingLeft: 20,
      fontSize: 16,
      lineHeight: 32,
      fontFamily: fonts.medium,
      opacity: 0.9,
      color: colors.palette.yellow68,
    } as TextStyle,

    ContentText: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
    } as TextStyle,

    TestLabel: {
      fontSize: 8,
      position: 'absolute',
      top: 12,
      left: 8,
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular
    } as TextStyle,

    BigLabelContentValue: {
      textAlign: 'center',
      fontSize: 14,
      lineHeight: 24,
      fontFamily: fonts.medium,
      opacity: 0.9,
      color: colors.palette.white
    } as TextStyle,

    BigLabelContentText: {
      textAlign: 'center',
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
    } as TextStyle,

    BigLabelContainer: {
      backgroundColor: colors.palette.green04,
      borderRadius: 4,
      borderCurve: 'continuous',
      marginVertical: 6,
      paddingHorizontal: 16
    } as ViewStyle,

    PracticeGameContainer: {
      backgroundColor: isDark ? colors.palette.blue1CF2 : colors.palette.white,
      flexDirection: 'row',
      paddingVertical: 6,
      justifyContent: 'space-around',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
    } as ViewStyle,

    PracticeGameBadge: {
      backgroundColor: colors.palette.red4E,
      borderRadius: 4,
      borderCurve: 'continuous',
    } as ViewStyle,

    PracticeGameBadgeText: {
      color: colors.palette.white,
      paddingHorizontal: 10,
      paddingVertical: 4,
      fontSize: 10,
      fontFamily: fonts.medium,
    } as TextStyle,

    PracticeGameBadgeHelperText: {
      color: isDark ? colors.palette.white : colors.palette.grey1D,
      paddingHorizontal: 10,
      paddingVertical: 4,
      fontSize: 10,
    } as TextStyle,

    CardBackground: {
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      borderRadius: CARD_BORDER_RADIUS,
      borderCurve: 'continuous',
      position: 'absolute',
      height: '100%',
      width: '100%',
    } as ImageStyle,

    CardViewGradient: {
      borderRadius: CARD_BORDER_RADIUS,
      borderCurve: 'continuous',
      resizeMode: 'center',
      position: 'absolute',
      flex: 1,
      width: '100%',
      height: '100%',
      borderWidth: 1,
      borderColor: colors.palette.yellowC5,
    } as ViewStyle,

    VipTagView: {
      position: 'absolute',
      top: 0,
      right: 0,
      overflow: 'hidden',
      borderTopRightRadius: CARD_BORDER_RADIUS,
    } as ImageStyle,

    PlayingCountContainer: {
      flexDirection: 'row'
    } as ViewStyle,

    PlayingIconWrapper: {
      backgroundColor: colors.palette.green35,
      height: 18,
      flexDirection: 'row',
      paddingHorizontal: 4,
      borderRadius: 4,
      borderCurve: 'continuous',
      alignItems: 'center',
      justifyContent: 'center',
      alignContent: 'center',
      top: 6,
      marginLeft: 8,
    } as ViewStyle,

    PlayingIcon: {
      height: 8,
      width: 8,
    } as ImageStyle,

    PlayingIconValue: {
      color: colors.palette.white,
      marginLeft: 4,
      fontFamily: fonts.medium,
      fontSize: 12,
    } as TextStyle,

    AofBg: {
      position: 'absolute',
      top: 0,
      left: 0,
    },

    AofLG: {
      position: 'absolute',
      width: '100%',
      height: CARD_HEIGHT,
      borderRadius: CARD_BORDER_RADIUS,
      borderCurve: 'continuous',
    } as ViewStyle,

    AofBorder: {
      position: 'absolute',
      width: '100%',
      height: CARD_HEIGHT,
      backgroundColor: colors.palette.transparent,
      borderRadius: CARD_BORDER_RADIUS,
      borderCurve: 'continuous',
      borderWidth: 0.5,
      borderLeftColor: colors.palette.redA80,
      borderRightColor: colors.palette.blue04,
      borderTopColor: colors.palette.redA80,
      borderBottomColor: colors.palette.blue04,
    } as ViewStyle,
  })
