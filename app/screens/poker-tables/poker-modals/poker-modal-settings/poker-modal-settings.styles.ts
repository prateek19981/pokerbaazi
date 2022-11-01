import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@baazi-games/rn-utils-device'
import { POPUP_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
  },
  Container: {
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 55,
    borderTopRightRadius: 55,
    borderWidth: 1,
  },
  HeaderContainer: {
    borderWidth: 1,
    justifyContent: 'center',
    borderTopLeftRadius: 105,
    borderTopRightRadius: 105,
    borderColor: colors.palette.black13,
  },
  HeaderText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 35,
    paddingTop: 7,
  },

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.SETTING
  },

  Bar: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
    marginTop: 10,
  },
  ContentContainer: {

    justifyContent: 'center',
    borderBottomColor: colors.palette.white,
    borderBottomWidth: 1,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 20,
    paddingRight: 20,
  },
  SeparatorText: {
    marginVertical: 10,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.whiteAD,
  },
  FooterContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 10,
    paddingRight: 10,
    alignItems: 'center',
    flexDirection: 'row',
  },
  PreFlopText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 14,
    paddingHorizontal: 0,
    paddingTop: 10,
    color: colors.palette.white,
  },
  SliderButtonsContainer: {
    flexDirection: 'row',
    paddingTop: 7,
  },
  ButtonContainer: {
    borderWidth: 1,
    borderRadius: 24 / 2,
    marginLeft: 5,
  },
  SwitchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    width: 80,
    height: 24,
    paddingLeft: 10,
    paddingRight: 10,
    textAlign: 'center',
    paddingHorizontal: 0,
    paddingVertical: 2,
    color: colors.palette.white86,
  },
  SliderContainer: {
    justifyContent: 'center',
    marginTop: -10,
    marginHorizontal: 10,
  },
  SliderContainerBottom: {
    marginBottom: (Device.insetBottom || 4) + 20,
  },
  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 51,
  },
  ItemText: {
    flex: 1,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  ItemDesc: {
    flex: 1,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontStyle: 'italic',
    fontSize: 10,
    marginTop: -8,
  },
  BorderActiveColor: {
    borderColor: colors.palette.blue,
  },
  BorderInActiveColor: {
    borderColor: colors.palette.grey,
  },

  BettingOptionsDisabledContainer: {
    display: 'none',
    backgroundColor: colors.palette.black75,
    height: 222,
    width: POPUP_WIDTH,
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BettingOptionsDisabledText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,
})
