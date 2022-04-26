import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../poker-tables/poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 12,
    paddingLeft: 50,
    paddingRight: 30,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
  } as ViewStyle,

  AddCashButton: {
    backgroundColor: colors.palette.green4E,
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    height: 25,
    width: Device.isFree ? 110 : 85,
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

  BuyInLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false,
  } as TextStyle,

  ContentContainer: {
    backgroundColor: colors.palette.white02,
    minHeight: 150,
  } as ViewStyle,

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  } as ViewStyle,

  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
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
    marginLeft: 4,
  } as TextStyle,

  Chips: {
    height: 15,
    width: 15,
  },

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 11,
  } as ViewStyle,

  BuyInButton: {
    flexDirection: 'row',
    height: 41,
    width: 176,
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 15,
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
    backgroundColor: colors.palette.black15,
    color: colors.palette.yellow42,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 22,
    padding: 0,
    includeFontPadding: false,
    alignSelf: 'center',
  } as TextStyle,

  BuyInText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 2,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  Container: {
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    height: 400,
  } as ViewStyle,

  ModalContainer: {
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
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    width: "100%",
  } as ViewStyle,

  BuyInLoaderContainer: {
    marginLeft: 6,
    display: 'none',
  } as ViewStyle,
})
