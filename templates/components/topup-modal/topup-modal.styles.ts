import { StyleSheet, ColorPropType, Platform, ViewStyle } from 'react-native'
import { Color } from '../../../../utils/colors'
import normalize from '../../../../utils/normalize-text'
import { grid } from '../../common.styles'
import { tableDimensions } from '../../adjuster'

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
  AddCashBalanceContainer: {
    borderBottomColor: Color.WHITE_O_1,
    borderBottomWidth: 1,
    paddingTop: 21,
    paddingBottom: 21,
    flexDirection: 'row',
  },
  AddCashContainer: {
    flex: 1,
    alignItems: 'center',
  },
  AddCashButton: {
    backgroundColor: Color.GREEN_02,
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    height: 25,
    width: 85,
  },
  BalanceContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  Balance: {
    color: '#fff',
    textAlign: 'center',
    fontFamily: font.regular,
    fontSize: 14,
  },
  BuyInLabelContainer: {
    flexDirection: 'row',
    marginTop: 5,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 16,
    fontFamily: font.regular,
    color: Color.WHITE,
  },
  Container: {
    backgroundColor: color.container,
    minHeight: 150,
    alignItems: 'center',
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
    // marginBottom: 11,
    width: 24,
  },
  Ranges: {
    flexDirection: 'row',
    // marginTop: 5,
    // flexGrow: 1,
    marginTop: 100,
    height: 30,
    // alignItems: 'flex-end',
  },
  Slider: {
    // flex: 1,
    height: 60,
    width: 350,
  },
  SliderContainer: {
    // backgroundColor: 'green',
    width: 350,
    marginTop: 35,
    marginBottom: 111,
    alignItems: 'center',
  } as ViewStyle,

  SliderContentContainer: {
    // justifyContent: 'center',
    // alignItems: 'center',
    // height: 60,
    // width: 257,
  },
  SmallText: {
    color: color.white,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  Title: {
    color: color.white,
    fontFamily: font.regular,
    fontSize: 14,
    textAlign: 'center',
    marginLeft: 4,
  },
  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 11,
  },
  TopUpButton: {
    height: 41,
    width: 176,
    backgroundColor: Color.BLUE_4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Color.BLUE_06,
    alignItems: 'center',
    justifyContent: 'center',
  },
  TopUpButtonContainer: {
    marginBottom: 51,
  },
  TopUpButtonText: {
    color: color.white,
    fontSize: 16,
    fontFamily: font.regular,
  },
  TopUpInput: {
    height: 35,
    width: 130,
    backgroundColor: Color.BLACK_O_15,
    color: Color.GOLD_EF,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 30,
    padding: 0,
  },
  TopUpText: {
    fontSize: 16,
    fontFamily: font.regular,
    color: color.white,
    marginVertical: 7,
  },
  TopUpContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  Wrapper: {
    // height: 481,
    backgroundColor: Color.BLACK_18,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  Modal: {
    backgroundColor: 'transparent',
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
    // margin: 0,
  },
})
