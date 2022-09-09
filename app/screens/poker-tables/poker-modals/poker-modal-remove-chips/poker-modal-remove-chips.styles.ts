import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

const COMMON_HORIZONTAL_PADDING = 20
const COMMON_VERTICL_PADDING = 30

export const styles = StyleSheet.create({
  BuyInLabelContainer: {
    flexDirection: 'row',
    width: Device.screenWidth - 20,
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingLeft: 10,
    paddingRight: 10,
  } as ViewStyle,

  BuyInLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    includeFontPadding: false,
  } as TextStyle,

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
  } as ViewStyle,

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  } as ViewStyle,

  Bar: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
  } as ViewStyle,

  SliderContainer: {
    width: '100%',
    justifyContent: 'center',
    paddingVertical: COMMON_VERTICL_PADDING,
    paddingHorizontal: 12
  } as ViewStyle,

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginLeft: 4,
  } as TextStyle,

  Chips: {
    height: 15,
    width: 15,
  },

  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 11,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    height: 600,
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN,
  } as ViewStyle,

  Divider: {
    height: 2,
    width: '100%',
    backgroundColor: colors.palette.grey838383,
    opacity: 0.22,
  },

  PaddingContainer: {
    paddingHorizontal: COMMON_HORIZONTAL_PADDING,
    paddingVertical: COMMON_VERTICL_PADDING,
    justifyContent: 'center',
    alignItems: 'center',
  },

  BlindsValue: {
    fontSize: 24,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  GameId: {
    fontSize: 20,
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
    paddingTop: 10,
  },

  CurrentChipsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: COMMON_HORIZONTAL_PADDING,
    paddingVertical: COMMON_VERTICL_PADDING,
  },

  CurrentChipsText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  CurrentChipsValue: {
    textAlign: 'center',
    fontSize: 16,
    color: colors.palette.orange,
    fontFamily: fonts.regular,
  },

  RemoveChipsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: COMMON_HORIZONTAL_PADDING,
  },

  InputBox: {
    flexDirection: 'row',
    backgroundColor: colors.palette.black24,
    paddingHorizontal: 10,
    paddingVertical: 5,
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  RemoveChipsInput: {
    width: 80,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'right'
  },

  RemoveChipsText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  RupeeSymbol: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    marginRight: 5,
  },

  CheckBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    justifyContent: 'center',
  },

  CheckboxLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
    flexWrap: 'wrap',
  },

  UncheckedBox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
  },

  CheckBoxIcon: {
    width: 15,
    height: 15
  },

  ButtonsContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: COMMON_VERTICL_PADDING,
    paddingBottom: COMMON_VERTICL_PADDING
  },

  ActionButton: {
    width: '48%',
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },

  ButtonText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  grey52: {
    backgroundColor: colors.palette.black80
  },

  blueF8: {
    backgroundColor: colors.palette.blue4A
  },

})
