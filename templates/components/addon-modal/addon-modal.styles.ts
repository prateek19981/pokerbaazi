import { StyleSheet, ColorPropType, Platform, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  light: 'FiraSans-Light',
}

export const styles = StyleSheet.create({
  BalanceContainer: {
    borderBottomColor: colors.palette.white_O_1, //Color.WHITE_O_1,
    borderBottomWidth: 1,
    paddingVertical: 21,
    flexDirection: 'row',
    paddingLeft: 40,
    alignItems: 'center',
  },
  Balance: {
    color: '#fff',
    textAlign: 'center',
    fontFamily: font.regular,
    fontSize: 14,
  },
  Container: {
    backgroundColor: colors.palette.white_02,
    minHeight: 150,
  },
  Header: {
    borderBottomColor: colors.palette.black_15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black_11,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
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
    fontFamily: font.regular,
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
    borderColor: colors.palette.blue_06,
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
    fontFamily: font.regular,
  },
  TopUpText: {
    fontSize: 16,
    fontFamily: font.regular,
    color: colors.palette.white,
    marginVertical: 7,
  },
  TopUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 50,
  },
  Wrapper: {
    height: 333,
    backgroundColor: colors.palette.black_18,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  Modal: {
    backgroundColor: 'transparent',
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
})
