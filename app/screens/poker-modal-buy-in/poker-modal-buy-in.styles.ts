import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  AddCashProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 12,
    paddingLeft: 50,
    paddingRight: 30,
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
  },

  AddCashContainer: {
    marginTop: 7,
    alignItems: 'center',
  },

  AddCashButton: {
    backgroundColor: colors.palette.green4E,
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

  AutoButtonLabel: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 7,
  },

  BorderColorActive: {
    borderColor: colors.palette.blue06,
  },

  BorderColorInActive: {
    borderColor: colors.palette.black24,
  },

  BGActiveColor: {
    backgroundColor: colors.palette.blue48,
  },

  BGInActiveColor: {
    backgroundColor: colors.palette.black24,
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

  Message: {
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
  ContentContainer: {
    backgroundColor: colors.palette.white02,
    minHeight: 150,
  },

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },

  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
  },

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 20,
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    padding: 0
  },

  Ranges: {
    flexDirection: 'row',
    marginTop: 100,
    height: 30,
  },

  Slider: {
    height: 60,
    width: 350,
  },

  SliderContainer: {
    width: 350,
    marginTop: 16,
    marginBottom: 45,
    alignSelf: 'center',
  } as ViewStyle,

  SliderContentContainer: {},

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
  },

  Chips: {
    height: 15,
    width: 15,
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
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    justifyContent: 'center',
  },

  TopUpButtonContainer: {
    marginTop: 40,
    marginBottom: 70,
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
    backgroundColor: colors.palette.black15,
    color: colors.palette.yellow42,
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

  Container: {
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    height: 500,
  },

  Modal: {
    backgroundColor: colors.palette.transparent,
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },

  fs17: {
    fontSize: 17,
  },

  InfoIcon: {
    position: 'absolute',
    top: -22,
    right: -2,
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

  ErrorMessageContainer: {
    flex: 1,
    justifyContent: 'space-evenly',
    paddingHorizontal: 20,
  },
})
