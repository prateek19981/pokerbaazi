import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

const FOOTER_PADDING_BOTTOM = Device.insetBottom || 14
const FOOTER_PADDING_TOP = 10
const FOOTER_HEIGHT = 46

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
    height: FOOTER_HEIGHT + FOOTER_PADDING_TOP + FOOTER_PADDING_BOTTOM,
    paddingTop: FOOTER_PADDING_TOP,
    paddingBottom: FOOTER_PADDING_BOTTOM,
  },
  ButtonContainer: {
    height: FOOTER_HEIGHT,
    width: 160,
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ButtonGreen: {
    backgroundColor: colors.palette.green04,
    marginLeft: 23,
  },
  ButtonRed: {
    backgroundColor: colors.palette.redAE3,
  },
  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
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
  DisableText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12
  },
  Header: {
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  Nudge: {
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
    marginBottom: 8,
    marginTop: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ThemeImage: {
    width: 180,
    height: 300,
    borderRadius: 16,
  },
  CardPreviewImage: {
    resizeMode: 'cover',
    width: 45,
    height: 65,
    marginHorizontal: 5
  },
  TabContainer: {
    flexDirection: 'row',
    height: 43,
    backgroundColor: colors.modalHeaderBackgroundColor,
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
    marginHorizontal: 8,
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
  TabComponentContainer: {
    height: 140,
    marginTop: 8,
    alignItems: 'center',
  },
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
  TopUpContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  Container: {
    backgroundColor: colors.modalBackgroundColor,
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

  TabComponent: {
    flexDirection: 'row',
    display: 'none',
    overflow: 'hidden'
  },

})
