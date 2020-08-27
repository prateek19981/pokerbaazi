import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  AddCashBalanceContainer: {
    borderBottomColor: colors.palette.whiteO1,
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
    backgroundColor: colors.palette.green4E,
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
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  Bottom: {
    // bottom: 8,
    marginVertical: 10,
    height: Device.screenHeight * 0.05,
    // position: 'absolute',
    width: '100%',
  },
  ButtonContainer: {
    width: Device.screenHeight * 0.15,
    height: Device.screenHeight * 0.05,
    alignItems: 'center',
    borderRadius: 4,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ButtonOrange: {
    backgroundColor: colors.palette.green4E,
  },
  ButtonGreen: {
    backgroundColor: colors.palette.orange15,
    marginLeft: 23,
  },
  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    paddingHorizontal: 0,
    paddingVertical: 0,
    fontFamily: fonts.medium,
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
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
  ContentContainer: {
    backgroundColor: colors.palette.white02,
    // minHeight: 667,
    alignItems: 'center',
  },
  Footer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    flex: 1,
    justifyContent: 'center',
  },
  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    height: Device.screenHeight * 0.1,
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
    marginTop: 35,
    marginBottom: 111,
    alignItems: 'center',
  } as ViewStyle,

  SliderContentContainer: {},
  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  TableView: {
    height: Device.screenHeight * 0.36,
    // width: Device.screenHeight * 0.24,
    marginBottom: 8,
    marginTop: 5,
    backgroundColor: colors.palette.black38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // TableViewSE: {
  //   height: Device.screenHeight * 0.33,
  //   width: Device.screenWidth * 0.4,
  //   marginBottom: 8,
  //   marginTop: 5,
  //   backgroundColor: colors.palette.black38,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  TableImageSE: {
    height: Device.screenHeight * 0.36,
    width: Device.screenHeight * 0.24,
    resizeMode: 'contain'
  },
  TabContainer: {
    flexDirection: 'row',
    height: Device.screenHeight * 0.06,
    backgroundColor: colors.palette.black1C,
  },
  Tabs: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  TabItems: {
    fontSize: Device.screenHeight * 0.02,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
  Themes: {
    marginHorizontal: 10,
    borderRadius: 2,
    // height: Device.screenHeight * 0.15,
    width: Device.screenWidth * 0.17,
  },
  ThemeBorderBlue: {
    borderWidth: 1.5,
    borderColor: colors.palette.blueE7,
  },
  ThemeBorderBlack: {
    borderWidth: 1.5,
    borderColor: colors.palette.black38,
  },
  ThemesContainer: {
    // height: Device.screenHeight*0.04,
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'flex-start',
  },
  ThemesItems: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black,
    paddingHorizontal: 8,
  },
  ThemesLabel: {
    fontFamily: fonts.regular,
    fontSize: Device.screenHeight * 0.012,
    color: colors.palette.white,
  },
  ThemesSmallImageContainer: {
    backgroundColor: colors.palette.black38,
    height: Device.screenHeight * 0.11,
    justifyContent: 'center',
  },
  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 13,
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
    marginBottom: 51,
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
    marginVertical: 7,
  },
  TopUpContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  Container: {
    backgroundColor: colors.palette.black18,
    // height: Device.screenHeight * 0.8,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },

  Modal: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  BlueBarView: {
    backgroundColor: colors.palette.blueE7,
    width: 53,
    height: 3,
    position: 'absolute',
    bottom: 0,
  },

  CardView: {
    flex: 1,
    // height: Device.screenHeight * 0.36,
    width: Device.screenHeight * 0.24,
    // resizeMode: 'center',
    paddingHorizontal: 20,
    justifyContent: 'center',
    // paddingLeft: 12,
    flexDirection: 'row',
    position: 'absolute',
  },
  TableCard: {
    resizeMode: 'contain',
    // flex: 1,
    height: Device.screenHeight * 0.048,
    width: Device.screenHeight * 0.036

    // height: '100%',
  },
  SmallTableImg: {
    alignSelf: 'center',
    height: Device.screenHeight * 0.1,
    resizeMode: 'contain',
  },
})
