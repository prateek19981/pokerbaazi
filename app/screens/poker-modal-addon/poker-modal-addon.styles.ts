import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  BalanceContainer: {
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
    paddingVertical: 21,
    flexDirection: 'row',
    paddingLeft: 40,
    alignItems: 'center',
  },
  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  BalanceValue: {
    fontSize: 17,
    paddingLeft: 5,
  },
  BalanceChips: {
    marginLeft: 15,
  },
  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
  },
  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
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
    marginBottom: 51,
    alignItems: 'center',
  },
  TopUpButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  },
  TopUpText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 7,
  },
  TopUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 50,
  },
  Container: {
    height: 333,
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },
  Modal: {
    justifyContent: 'flex-end',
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

})
