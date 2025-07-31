import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'
import { Z_INDEX_MODALS } from '../poker-tables/poker-table-view/poker-table-view.config'

const MODAL_BORDER_RADIUS = 46
const MODAL_MARGIN_HORIZONTAL = 0
const MODAL_MARGIN_BOTTOM = 0
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 2 * MODAL_MARGIN_HORIZONTAL

export const makeStyles = (colors: any, isDark: boolean): StyleSheet.NamedStyles<Record<string, ViewStyle>> =>
  StyleSheet.create<Record<string, ViewStyle>>({
    ModalContainer: {
      backgroundColor: colors.palette.black50,
      justifyContent: 'flex-end',
      alignItems: 'center'
    } as ViewStyle,

    LoaderContainer: {
      position: 'absolute',
      alignSelf: 'center',
      alignItems: 'center',
      borderTopLeftRadius: MODAL_BORDER_RADIUS,
      borderTopRightRadius: MODAL_BORDER_RADIUS,
      width: MODAL_WIDTH,
      marginBottom: MODAL_MARGIN_BOTTOM,
      backgroundColor: isDark ? colors.palette.blueE2C : colors.palette.white
    } as ViewStyle,

    Container: {
      backgroundColor: isDark ? colors.palette.blueE2C : colors.palette.white,
      borderTopLeftRadius: MODAL_BORDER_RADIUS,
      borderTopRightRadius: MODAL_BORDER_RADIUS,
      width: MODAL_WIDTH,
      marginBottom: MODAL_MARGIN_BOTTOM
    } as ViewStyle,

    FullSizeContainer: {
      height: 420,
      justifyContent: 'space-between'
    },

    ContentContainer: {
      backgroundColor: isDark ? colors.palette.blueE2C : colors.palette.white,
      minHeight: 150,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25
    } as ViewStyle,

    Modal: {
      zIndex: Z_INDEX_MODALS.BUY_IN
    } as ViewStyle,

    PokerBreakContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      alignSelf: 'center',
      marginTop: 30,
      backgroundColor: isDark ? colors.palette.navyblue100 : colors.palette.white
    } as ViewStyle,
    PokerBreakTagline: {
      color: isDark ? colors.palette.white : colors.palette.black,
      fontFamily: fonts.bold,
      fontSize: 18,
      marginVertical: 5,
      marginTop: 15
    } as TextStyle,
    GamePlayDisabledTagline: {
      marginTop: 15,
      color: isDark ? colors.palette.white : colors.palette.gray,
      fontFamily: fonts.medium
    } as TextStyle,
    PokerBreakTime: {
      color: isDark ? colors.palette.white : colors.palette.redF27,
      fontFamily: fonts.medium,
      fontSize: 16,
      marginVertical: 5
    } as TextStyle,
    FlexRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center'
    } as ViewStyle,

    BuyInButton: {
      flexDirection: 'row',
      backgroundColor: colors.palette.green04,
      alignItems: 'center',
      alignSelf: 'center',
      justifyContent: 'center',
      marginTop: 90,
      marginBottom: 16,
      width: MODAL_WIDTH - 40,
      height: 44,
      borderRadius: 8
    } as ViewStyle,

    BuyInButtonDisable: {
      opacity: 0.3,
      backgroundColor: colors.palette.grey71
    } as ViewStyle,

    BuyInButtonText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.regular,
      textAlign: 'center',
      includeFontPadding: false
    } as TextStyle,

    StakePreferencesHeader: {
      fontFamily: fonts.semibold,
      fontSize: 16,
      marginVertical: 5,
      marginTop: 28,
      color: isDark ? colors.palette.white : colors.palette.black18
    } as TextStyle,

    StakePreferencesSubText: {
      fontFamily: fonts.regular,
      fontSize: 14,
      width: 250,
      textAlign: 'center',
      color: isDark ? colors.palette.white : colors.palette.gray
    } as TextStyle,

    StakePreferencesImage: {
      width: 100,
      height: 100
    } as ImageStyle,
    ShowBuyInButton: {
      opacity: 1,
      backgroundColor: colors.palette.green04
    } as ViewStyle,

    AdjustLimitButton: {
      height: 44,
      width: Device.screenWidth / 1.1,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 30,
      borderRadius: 7,
      marginTop: 70
    } as ViewStyle,

    CustomFontSize: {
      fontSize: 16,
      color: colors.palette.white,
      fontFamily: fonts.semibold
    } as TextStyle,

    HeaderText: {
      fontSize: 14,
      fontFamily: fonts.semibold,
      color: isDark ? colors.palette.white : colors.palette.black,
      alignSelf: 'center',
      marginTop: 12
    } as TextStyle,

    HeaderTextWithGame: {
      fontSize: 14,
      fontFamily: fonts.semibold,
      color: isDark ? colors.palette.white : colors.palette.black,
      alignSelf: 'center',
      marginTop: 12,
      textTransform: 'uppercase'
    } as TextStyle
  })