import { StyleSheet, ColorPropType, Platform, ViewStyle } from 'react-native'
import { Color } from '../../../app/utils/colors'

const color = {
  // background: 'rgba(17, 36, 46, 0.2)',
  white: Color.WHITE,
  blue: Color.BLUE_95,
  hrBlack: Color.BLACK_15,
  container: Color.WHITE_02,
}

const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  light: 'FiraSans-Light',
}

export const styles = StyleSheet.create({
  BalanceContainer: {
    borderBottomColor: Color.WHITE_O_1,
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
    backgroundColor: color.container,
    minHeight: 150,
  },
  Header: {
    borderBottomColor: color.hrBlack,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: Color.BLACK_11,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  Nodge: {
    alignSelf: 'center',
    backgroundColor: color.white,
    borderRadius: 5,
    height: 2,
    width: 24,
  },
  Title: {
    color: color.white,
    fontFamily: font.regular,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 13,
  },
  TopUpButton: {
    height: 41,
    width: 136,
    backgroundColor: Color.BLUE_4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Color.BLUE_06,
    alignItems: 'center',
    justifyContent: 'center',
  },
  TopUpButtonContainer: {
    marginBottom: 51,
    alignItems: 'center',
  },
  TopUpButtonText: {
    color: color.white,
    fontSize: 16,
    fontFamily: font.regular,
  },
  TopUpText: {
    fontSize: 16,
    fontFamily: font.regular,
    color: color.white,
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
    backgroundColor: Color.BLACK_18,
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
