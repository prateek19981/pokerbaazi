import { StyleSheet, ColorPropType, Platform, ViewStyle, ImageStyle } from 'react-native'
// import { Color } from '../../../app/utils/colors'
import { colors, fonts } from '../../../app/theme'

// const color = {
//   // background: 'rgba(17, 36, 46, 0.2)',
//   white: Color.WHITE,
//   blue: Color.BLUE_95,
//   hrBlack: Color.BLACK_15,
//   container: Color.WHITE_02,
// }

export const styles = StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 12,
    paddingLeft: 50,
    paddingRight: 30,
    borderBottomColor: colors.palette.white_O_1,
    borderBottomWidth: 1,
  },
  AddCashBalanceContainer: {
    // backgroundColor: 'red',
  },
  AddCashContainer: {
    marginTop: 7,
    alignItems: 'center',
  },
  AddCashButton: {
    backgroundColor: colors.palette.green_4e,
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    height: 25,
    width: 85,
  },
  AutoButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 35,
  },
  AutoButton: {
    height: 35,
    width: 115,
    borderRadius: 4,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  AutoButtonShadow: {
    shadowColor: colors.palette.blue_06,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.55,
    shadowRadius: 14.78,

    elevation: 22,
  },
  AutoButtonLabel: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 7,
  },
  BalanceContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  BuyInLabelContainer: {
    flexDirection: 'row',
    marginTop: 5,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    paddingLeft: 30,
    paddingRight: 5,
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
  CheckBoxImage: {
    height: 20,
    width: 20,
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue,
    height: 20,
    width: 20,
  } as ImageStyle,
  Container: {
    backgroundColor: colors.palette.white_02,
    minHeight: 150,
    // alignItems: 'center',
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
    // marginBottom: 11,
    width: 24,
  },
  progressNumber: {
    color: colors.palette.white,
    fontSize: 20,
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
    width: 350,
    marginTop: 16,
    marginBottom: 45,
    alignSelf: 'center',
  } as ViewStyle,

  SliderContentContainer: {
    // justifyContent: 'center',
    // alignItems: 'center',
    // height: 60,
    // width: 257,
  },
  SmallText: {
    color: colors.palette.white,
    fontFamily: 'FiraSans-Regular',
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
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue_06,
    alignItems: 'center',
    justifyContent: 'center',
  },
  TopUpButtonContainer: {
    marginTop: 56,
    marginBottom: 51,
    alignItems: 'center',
  },
  TopUpButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  },
  TopUpInput: {
    height: 35,
    width: 130,
    backgroundColor: colors.palette.black_15,
    color: colors.palette.yellow_42,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 30,
    padding: 0,
  },
  TopUpText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 2,
  },
  TopUpContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  Wrapper: {
    // height: 481,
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
