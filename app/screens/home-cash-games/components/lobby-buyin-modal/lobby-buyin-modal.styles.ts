import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../poker-tables/poker-table-view/poker-table-view.config'

const MODAL_BORDER_RADIUS = 46
const MODAL_MARGIN_HORIZONTAL = 0
const MODAL_MARGIN_BOTTOM = 0
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 2 * MODAL_MARGIN_HORIZONTAL
const SLIDER_WIDTH = MODAL_WIDTH - 40

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    AddCashProgressContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 30,
      paddingRight: 30,
      borderBottomColor: isDark ? colors.palette.whiteO1 : colors.palette.greyEC,
      borderBottomWidth: 1
    } as ViewStyle,

    AddCashButton: {
      backgroundColor: colors.palette.green04,
      alignItems: 'center',
      borderRadius: 8,
      justifyContent: 'center',
      height: 34,
      marginTop: 7
    } as ViewStyle,

    BalanceContainer: {
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      paddingTop: 5
    },

    Balance: {
      color: colors.inverseBlackWhiteColor,
      textAlign: 'center',
      fontFamily: fonts.regular,
      fontSize: 14,
      includeFontPadding: false
    } as TextStyle,

    BuyInLabelContainer: {
      flexDirection: 'row',
      width: SLIDER_WIDTH - 30,
      alignSelf: 'center',
      justifyContent: 'space-between',
      marginBottom: 6
    } as ViewStyle,

    FlexRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center'
    } as ViewStyle,

    BuyInLabel: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: colors.inverseBlackWhiteColor,
      backgroundColor: isDark ? colors.modalHeaderBackgroundColor : colors.palette.blue2SK,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 6,
      minWidth: 80,
      textAlign: 'center',
      borderWidth: 1,
      borderColor: colors.palette.blue2AT
    } as TextStyle,

    ContentContainer: {
      backgroundColor: isDark ? colors.modalBackgroundColor : colors.palette.white,
      minHeight: 150
    } as ViewStyle,

    Header: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 54,
      flexDirection: 'row',
      backgroundColor: isDark ? colors.modalBackgroundColor : colors.palette.white,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25
    } as ViewStyle,

    SliderContainer: {
      width: '100%',
      justifyContent: 'center'
    } as ViewStyle,

    SmallText: {
      color: colors.palette.white,
      fontFamily: fonts.regular,
      fontSize: 12,
      paddingHorizontal: 0,
      paddingVertical: 0,
      textAlign: 'center'
    },

    Title: {
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular,
      fontSize: 14,
      textAlign: 'center',
      marginLeft: 8
    } as TextStyle,

    BuyInButton: {
      flexDirection: 'row',
      backgroundColor: colors.palette.green04,
      alignItems: 'center',
      alignSelf: 'center',
      justifyContent: 'center',
      marginTop: 20,
      marginBottom: 15,
      width: SLIDER_WIDTH,
      height: 54,
      borderRadius: 8
    } as ViewStyle,

    BuyInButtonDisabled: {
      backgroundColor: colors.palette.greyE9E
    } as ViewStyle,

    DisabledBuyInButton: {
      flexDirection: 'row',
      backgroundColor: colors.palette.gray13,
      alignItems: 'center',
      alignSelf: 'center',
      justifyContent: 'center',
      marginTop: 20,
      marginBottom: 15,
      width: SLIDER_WIDTH,
      height: 54,
      borderRadius: 8
    } as ViewStyle,

    BuyInButtonText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.regular,
      textAlign: 'center',
      includeFontPadding: false
    } as TextStyle,

    BuyInInputContainer: {
      backgroundColor: isDark ? colors.modalHeaderBackgroundColor : colors.palette.blue2SK,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      borderRadius: 10,
      paddingLeft: 12
    } as ViewStyle,

    EditIcon: {
      position: 'absolute',
      left: 12
    },

    BuyInInput: {
      height: 36,
      width: 130,
      color: colors.palette.yellow42,
      textAlign: 'center',
      borderRadius: 4,
      fontSize: 22,
      padding: 0,
      includeFontPadding: false,
      alignSelf: 'center'
    } as TextStyle,

    BuyInText: {
      fontSize: 15,
      fontFamily: fonts.regular,
      color: colors.inverseBlackWhiteColor,
      marginVertical: 10,
      textAlign: 'center',
      includeFontPadding: false
    } as TextStyle,

    Container: {
      backgroundColor: isDark ? colors.modalHeaderBackgroundColor : colors.palette.blue2SK,
      borderTopLeftRadius: MODAL_BORDER_RADIUS,
      borderTopRightRadius: MODAL_BORDER_RADIUS,
      width: MODAL_WIDTH,
      marginBottom: MODAL_MARGIN_BOTTOM,
      paddingBottom: Device.insetBottom || 14
    } as ViewStyle,

    ModalContainer: {
      backgroundColor: colors.palette.black50,
      justifyContent: 'flex-end',
      alignItems: 'center'
    } as ViewStyle,

    Modal: {
      zIndex: Z_INDEX_MODALS.BUY_IN
    } as ViewStyle,

    FS17: {
      fontSize: 17
    } as TextStyle,

    InfoIcon: {
      position: 'absolute',
      top: -22,
      right: -2
    } as ViewStyle,

    TopupErrorMessageContainer: {
      display: 'none',
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'center',
      marginHorizontal: 0
    } as ViewStyle,

    ShowTrueError: {
      display: 'flex'
    } as ViewStyle,

    AvailabilityMessage: {
      color: colors.inverseBlackWhiteColor,
      fontSize: 14,
      fontFamily: fonts.regular,
      textAlign: 'center',
      lineHeight: 21,
      marginHorizontal: 8
    } as TextStyle,

    LoaderContainer: {
      position: 'absolute',
      alignSelf: 'center',
      alignItems: 'center',
      borderTopLeftRadius: MODAL_BORDER_RADIUS,
      borderTopRightRadius: MODAL_BORDER_RADIUS,
      // height: MODAL_HEIGHT,
      width: MODAL_WIDTH,
      marginBottom: MODAL_MARGIN_BOTTOM,
      backgroundColor: isDark ? colors.modalBackgroundColor : colors.palette.white
    } as ViewStyle,

    BuyInLoaderContainer: {
      marginLeft: 6,
      display: 'none'
    } as ViewStyle,

    DisplayBuyInLoader: {
      display: 'flex'
    } as ViewStyle,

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
      borderRadius: 7
    } as ViewStyle,

    StateRestrictNudge: {
      marginHorizontal: 16,
      marginTop: 16
    } as ViewStyle
  })
