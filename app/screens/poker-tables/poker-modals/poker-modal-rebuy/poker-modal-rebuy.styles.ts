import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  BalanceContainer: {
    flex: 0.2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 25
  },

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    padding: 0,
  },

  BalanceView: {
    flexDirection: 'row',
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
    paddingVertical: 15,
    // paddingHorizontal: 40,
    alignItems: 'center',
    // justifyContent: 'space-between',
  },

  BalanceAmt: {
    fontSize: 17,
    paddingLeft: 5
  },

  Header: {
    flex: 0.1,
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },

  Bar: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
    marginTop: 8,
  },

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    height: '100%',
    marginTop: 13,
  },

  TopUpButton: {
    height: 41,
    width: 136,
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    justifyContent: 'center',
  },

  TopUpButtonContainer: {
    marginHorizontal: 20,
  },

  TopUpButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  },

  TopUpTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 17,
  },

  TopUpText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    height: 19,
    padding: 0,
  },

  TopUpContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    marginHorizontal: 60
  },

  Container: {
    height: 333,
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    borderWidth: 1,
    borderColor: colors.palette.black1A,
  },

  ContainerRestricted: {
    height: 400
  },

  ErrorMsgContainer: {
    height: 333,
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    borderWidth: 1,
    borderColor: colors.palette.black1A,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'none'
  },

  Modal: {
    justifyContent: 'flex-end',
  },

  ProgressNumber: {
    position: 'absolute',
    fontSize: 18,
    lineHeight: 22,
    textAlign: 'center',
    left: 10,
    top: 10,
    right: 10,
    bottom: 10,
    color: colors.palette.white,
  },

  TopUpAmt: {
    marginLeft: 20
  },

  DoubleRebuyContainer: {
    marginTop: 12
  },

  LoaderContainer: {
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },

  ReBuyAmountContainer: {
    flex: 0.5,
    justifyContent: 'center'
  },

  ReBuyButtonContainer: {
    flex: 0.3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ErrorText: {
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.REBUY
  } as ViewStyle,

  Hidden: {
    display: 'none'
  },

  StateRestrictNudge: {
    margin: 16
  } as ViewStyle
})
