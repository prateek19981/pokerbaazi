import { StyleSheet } from 'react-native'
import { Color } from '../../../app/utils/colors'

const color = {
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
    paddingVertical: 15,
    flexDirection: 'row',
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Balance: {
    color: '#fff',
    textAlign: 'center',
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  Container: {
    backgroundColor: color.container,
    // minHeight: 150,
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
  TopUpTitleText: {
    fontSize: 14,
    fontFamily: font.regular,
    color: color.white,
    lineHeight: 17,
    // marginVertical: 7,
  },
  TopUpText: {
    fontSize: 16,
    fontFamily: font.regular,
    color: color.white,
    lineHeight: 19,
    // marginVertical: 7,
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
    borderWidth: 1,
    borderColor: '#13181A',
  },
  Modal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  ProgressNumber: {
    color: color.white,
    fontSize: 18,
    lineHeight: 22,
  },

  TopUpDoubleContainer: {
    flexDirection: 'row',
    // justifyContent: 'center',
    marginLeft: 25,
    alignItems: 'center',
    marginTop: 40,
  },
  TopUpDoubleButtonContainer: {
    marginTop: 38,
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    flexDirection: 'row',
    height: '100%',
  },
})
