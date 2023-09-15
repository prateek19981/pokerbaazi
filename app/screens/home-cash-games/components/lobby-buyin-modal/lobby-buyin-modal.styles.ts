import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../poker-tables/poker-table-view/poker-table-view.config'

const MODAL_BORDER_RADIUS = 46
const MODAL_MARGIN_HORIZONTAL = 0
const MODAL_MARGIN_BOTTOM = 0
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - (2 * MODAL_MARGIN_HORIZONTAL)
const SLIDER_WIDTH = MODAL_WIDTH - 40

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 12,
    paddingLeft: 50,
    paddingRight: 30,
    backgroundColor: isDark ? colors.palette.black15 : colors.palette.blue2SK,
  } as ViewStyle,

  AddCashButton: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    height: 34,
    marginTop: 7,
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
    includeFontPadding: false,
  } as TextStyle,

  BuyInLabelContainer: {
    flexDirection: 'row',
    width: SLIDER_WIDTH - 20,
    marginTop: 5,
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    includeFontPadding: false,
  } as TextStyle,

  ContentContainer: {
    minHeight: 150,
  } as ViewStyle,

  Header: {
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
  } as ViewStyle,

  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.inverseBlackWhiteColor,
    borderRadius: 5,
    height: 3,
    width: 44,
  } as ViewStyle,

  SliderContainer: {
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: 20,
  } as ViewStyle,

  Slider: {
    height: 60,
    justifyContent: 'center',
  } as ViewStyle,

  SliderStyle: {
    width: SLIDER_WIDTH,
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
    marginLeft: 8,
  } as TextStyle,

  Chips: {
    height: 20,
    width: 20,
  },

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 11,
  } as ViewStyle,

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
    borderRadius: 8,
  } as ViewStyle,

  BuyInButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  BuyInInput: {
    height: 35,
    width: 130,
    backgroundColor: isDark ? colors.palette.black15 : colors.palette.blue2SK,
    color: colors.palette.yellow42,
    textAlign: 'center',
    borderRadius: 16,
    fontSize: 22,
    padding: 0,
    includeFontPadding: false,
    alignSelf: 'center',
  } as TextStyle,

  BuyInText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginVertical: 2,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  Container: {
    backgroundColor: isDark ? colors.palette.black18 : colors.palette.white,
    borderTopLeftRadius: MODAL_BORDER_RADIUS,
    borderTopRightRadius: MODAL_BORDER_RADIUS,
    width: MODAL_WIDTH,
    marginBottom: MODAL_MARGIN_BOTTOM,
    paddingBottom: Device.insetBottom || 14,
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.black50,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN,
  } as ViewStyle,

  FS17: {
    fontSize: 17,
  } as TextStyle,

  InfoIcon: {
    position: 'absolute',
    top: -22,
    right: -2,
  } as ViewStyle,

  TopupErrorMessageContainer: {
    display: 'none',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    marginHorizontal: 0,
  } as ViewStyle,

  AvailabilityMessage: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 21,
    marginHorizontal: 8,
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
    backgroundColor: isDark ? colors.palette.black18 : colors.palette.white
  } as ViewStyle,

  BuyInLoaderContainer: {
    marginLeft: 6,
    display: 'none',
  } as ViewStyle,

  Flex: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },

  Image: {
    marginRight: -6
  }
})
