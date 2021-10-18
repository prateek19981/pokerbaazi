import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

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

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.THEME
  },

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  Bottom: {
    justifyContent: 'center',
    bottom: 20,
    position: 'absolute',
    width: '100%',
  },
  ButtonContainer: {
    height: 35,
    width: 115,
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
    alignItems: 'center',
  },
  FooterButton: {
    flexDirection: 'row',
    alignItems: 'stretch',
    flex: 1,
    justifyContent: 'center',
    display: 'flex'
  },
  FooterText: {
    flexDirection: 'row',
    alignItems: 'stretch',
    flex: 1,
    justifyContent: 'center',
    display: 'none'
  },
  DiableText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12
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

  SmallText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  TableView: {
    width: 180,
    height: 300,
    marginBottom: 8,
    marginTop: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ThemeImage: {
    width: 180,
    height: 300,
  },
  // CardBackPreviewImage: {
  //   resizeMode: 'contain',
  //   width: 45,
  //   height: 56,
  //   // marginBottom: 3
  // },
  CardPreviewImage: {
    resizeMode: 'cover',
    width: 45,
    height: 65,
    marginHorizontal: 5
  },
  TabContainer: {
    flexDirection: 'row',
    height: 43,
    backgroundColor: colors.palette.black1C,
  },
  Tabs: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  TabItems: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
  Themes: {
    marginTop: 6,
    marginHorizontal: 12,
    borderRadius: 6,
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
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
    height: 200,
    marginTop: 8,
    alignItems: 'center',
  },
  // ThemesItems: {
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   // backgroundColor: colors.palette.black,
  //   paddingHorizontal: 9,
  // },
  ThemesLabel: {
    width: '100%',
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white,
    textAlign: 'center',
    paddingVertical: 3,
    backgroundColor: colors.palette.black,
  },
  ThemesSmallImageContainer: {
    // backgroundColor: colors.palette.black38,
    height: 100,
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
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },

  Modal: {
    justifyContent: 'flex-end',
  },
  BlueBarView: {
    backgroundColor: colors.palette.blueE7,
    width: 53,
    height: 3,
    position: 'absolute',
    bottom: 0,
    opacity: 0,
  },

  CardView: {
    flexDirection: 'row',
    position: 'absolute',
    alignItems: 'center',
  },

  SmallTableImg: {
    width: 60,
    height: 100,
    resizeMode: 'contain',
  },

  SmallCardImg: {
    // width: 45,
    height: 50,
    resizeMode: 'contain',
    borderWidth: 0,
    borderRadius: 3,
  },

  TabComponentContainer: {
    alignItems: 'center'
  },

  TabComponent: {
    flexDirection: 'row',
    display: 'none',
    overflow: 'hidden'
  },

})
