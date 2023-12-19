import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../constants'

const COMMON_HORIZONTAL_PADDING = 20
const COMMON_VERTICL_PADDING = 20
const BORDER_RADIUS_TOP = 30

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
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.modalHeaderBackgroundColor,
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
    paddingHorizontal: 12,
    alignContent: 'center',
    alignItems: 'center',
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
    backgroundColor: colors.modalBackgroundColor,
    borderColor: colors.palette.black1A,
    width: POPUP_WIDTH,
    height: 374,
    borderTopLeftRadius: BORDER_RADIUS_TOP,
    borderTopRightRadius: BORDER_RADIUS_TOP,
    paddingBottom: Device.insetBottom || 14
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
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
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  CurrentChipsValue: {
    textAlign: 'center',
    fontSize: 16,
    color: colors.palette.orange,
    fontFamily: fonts.medium,
  },

  InputBox: {
    flexDirection: 'row',
    backgroundColor: colors.palette.black24,
    paddingHorizontal: 10,
    paddingVertical: 5,
    height: 46,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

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
    marginBottom: 4,
  },

  RupeeSymbol: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    marginRight: 5,
  },

  CheckBoxContainer: {
    maxWidth: 150,
    width: 150,
    height: 36,
  },

  CheckboxLabel: {
    fontSize: 11,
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
    justifyContent: 'center',
    marginTop: COMMON_VERTICL_PADDING,
    paddingBottom: COMMON_VERTICL_PADDING
  },

  ActionButton: {
    width: 140,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  ButtonCancel: {
    backgroundColor: colors.palette.redAE3
  },

  ButtonOkay: {
    backgroundColor: colors.palette.green04
  },

  DisabledOverlayContainer: {
    position: 'absolute',
    backgroundColor: colors.palette.black75,
    top: 0,
    left: 0,
    height: 146,
    width: POPUP_WIDTH,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  DisabledOverlayText: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'center'
  } as TextStyle,

})
