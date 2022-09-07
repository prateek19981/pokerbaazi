import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../poker-tables/poker-table-view/poker-table-view.config'

const MODAL_BORDER_RADIUS = 46
const MODAL_MARGIN_HORIZONTAL = 8
const MODAL_MARGIN_BOTTOM = 22
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - (2 * MODAL_MARGIN_HORIZONTAL)
const MODAL_HEIGHT = MODAL_WIDTH * 900 / 1456

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 6,
    width: 130,
    borderRadius: 10,
  } as ViewStyle,

  AddCashButton: {
    backgroundColor: colors.palette.green4E,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    height: 34,
    width: 120,
    marginTop: 7,
  } as ViewStyle,

  BalanceContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: 5
  },

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    includeFontPadding: false,
  } as TextStyle,

  BuyInLabelContainer: {
    flexDirection: 'row',
    width: 350,
    marginTop: 5,
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingLeft: 25,
    paddingRight: 5,
    marginBottom: 15,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    height: (MODAL_HEIGHT - 6) * 0.55,
    backgroundColor: colors.palette.black75,
    justifyContent: 'center',
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: (MODAL_HEIGHT - 6) * 0.45,
    paddingHorizontal: 16,
  } as ViewStyle,

  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 3,
    width: 44,
    marginTop: 6,
  } as ViewStyle,

  SliderContainer: {
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: 20,
  } as ViewStyle,

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },

  Title: {
    color: colors.palette.white,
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
    backgroundColor: colors.palette.black50,
    borderRadius: 100,
    paddingRight: 10,
    paddingLeft: 2,
    height: 28,
    marginLeft: 10,
  } as ViewStyle,

  BuyInButton: {
    flexDirection: 'row',
    height: 50,
    width: 180,
    backgroundColor: colors.palette.green4E,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 15,
  } as ViewStyle,

  BuyInButtonText: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  BuyInInput: {
    color: colors.palette.whiteFF,
    textAlign: 'center',
    fontSize: 18,
    padding: 0,
    includeFontPadding: false,
    alignSelf: 'center',
  } as TextStyle,

  ContainerImage: {
    borderRadius: MODAL_BORDER_RADIUS,
    height: MODAL_HEIGHT,
    width: MODAL_WIDTH,
    marginHorizontal: MODAL_MARGIN_HORIZONTAL,
    marginBottom: MODAL_MARGIN_BOTTOM,
    overflow: 'hidden',
    paddingTop: 2,
    paddingBottom: Device.isIOS ? Device.insetBottom : 12
  },

  Container: {
    height: MODAL_HEIGHT,
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.palette.black50,
    justifyContent: 'flex-end',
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
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 21,
    marginHorizontal: 8,
  } as TextStyle,

  LoaderContainer: {
    position: 'absolute',
    alignSelf: 'center',
    borderRadius: MODAL_BORDER_RADIUS,
    height: MODAL_HEIGHT,
    width: MODAL_WIDTH,
    marginHorizontal: MODAL_MARGIN_HORIZONTAL,
    marginBottom: MODAL_MARGIN_BOTTOM,
    backgroundColor: isDark ? colors.palette.black18 : colors.palette.white
  } as ViewStyle,

  BuyInLoaderContainer: {
    marginLeft: 6,
    display: 'none',
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32,
    transform: [{ rotate: '-180deg' }],
    top: -2,
    left: -4
  } as ViewStyle,
})
