import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const CARD_MARGIN_HORIZONTAL = 16
const CARD_BORDER_RADIUS = 16
const AOF_SVG_ASPECT_RATIO = 344 / 88
const AOF_TILE_ASPECT_RATIO = 193 / 320
export const AOF_SVG_WIDTH = Math.min(Device.screenWidth, 500) - (CARD_MARGIN_HORIZONTAL * 2)
export const AOF_SVG_HEIGHT = AOF_SVG_WIDTH / AOF_SVG_ASPECT_RATIO
const AOF_TILE_OFFSET = 9
const AOF_TILE_HEIGHT = AOF_SVG_HEIGHT - AOF_TILE_OFFSET
const AOF_TILE_WIDTH = AOF_TILE_HEIGHT * AOF_TILE_ASPECT_RATIO

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      borderRadius: CARD_BORDER_RADIUS,
      borderCurve: 'continuous',
      width: AOF_SVG_WIDTH,
      height: AOF_SVG_HEIGHT,
      marginHorizontal: CARD_MARGIN_HORIZONTAL,
      marginVertical: 12,
      backgroundColor: colors.palette.transparent,
      flexDirection: 'column',
    } as ViewStyle,

    Row: {
      flexDirection: 'row',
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

    GameTypeBadgeSuperHoldem: {
      minWidth: 90,
    } as ViewStyle,

    ContentContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      width: '100%',
      height: AOF_SVG_HEIGHT,
      overflow: 'visible',
      borderRadius: 8,
      borderCurve: 'continuous',
    } as ViewStyle,

    TopContent: {
      width: 100,
      left: 70,
      bottom: AOF_TILE_OFFSET,
    } as ViewStyle,

    MiddleContent: {
      width: 100,
      top: AOF_TILE_OFFSET,
      left: 30,
    } as ViewStyle,

    BottomContent: {
      width: 80,
      top: AOF_TILE_OFFSET,
      right: 16,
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
      top: 8,
      left: 0,
    } as ViewStyle,

    ContentIcon: {
      width: 16,
      height: 16,
    } as ImageStyle,

    ContentValue: {
      paddingLeft: 20,
      fontSize: 16,
      lineHeight: 32,
      fontFamily: fonts.medium,
      opacity: 0.9,
      color: isDark ? colors.palette.white : colors.palette.black27,
    } as TextStyle,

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

    AofImageRight: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: AOF_TILE_WIDTH,
      height: AOF_TILE_HEIGHT,
      overflow: 'hidden',
    } as ImageStyle,

    AofImageLeft: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: AOF_TILE_WIDTH,
      height: AOF_TILE_HEIGHT,
      overflow: 'hidden',
    } as ImageStyle,

    FlashLogo: {
      width: 44,
      height: 22,
    } as ImageStyle,

    RITBlock: {
      borderRadius: 4,
      borderCurve: 'continuous',
      borderWidth: 1,
      borderColor: isDark ? colors.palette.black46 : colors.palette.greyCC,
      backgroundColor: isDark ? colors.palette.black27 : colors.palette.whiteEA,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 6,
      paddingVertical: 4,
      paddingHorizontal: 12,
    } as ViewStyle,

    TestLabel: {
      fontSize: 8,
      position: 'absolute',
      top: 14,
      right: 40,
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular,
    } as TextStyle,

    CardViewCustomPractice: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
    } as ViewStyle,

    CardViewZoom: {
      backgroundColor: isDark ? colors.palette.black1A : colors.palette.blue2SK,
    } as ViewStyle,

    PracticeIndicator: {
      backgroundColor: colors.palette.red4E,
      width: 8,
      borderTopLeftRadius: 12,
      borderBottomLeftRadius: 12,
    } as ViewStyle,

    BottomContentFree: {
      // width: 80,
      flexDirection: 'column',
      marginRight: 30,
    } as ViewStyle,

    BigLabelContentValue: {
      textAlign: 'center',
      fontSize: 14,
      lineHeight: 24,
      fontFamily: fonts.medium,
      opacity: 0.9,
      color: colors.palette.white,
    } as TextStyle,

    BigLabelContentText: {
      textAlign: 'center',
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
    } as TextStyle,

    BigLabelContainer: {
      backgroundColor: colors.palette.green22,
      borderRadius: 4,
      borderCurve: 'continuous',
      marginVertical: 6,
      paddingHorizontal: 16,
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
    }
  })
