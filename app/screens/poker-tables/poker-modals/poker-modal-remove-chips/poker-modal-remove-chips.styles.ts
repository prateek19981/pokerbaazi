import { Platform, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../constants'

const DEFINED_SPACING = 16
const MODAL_HEIGHT = 320

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.BUY_IN
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Container: {
    width: POPUP_WIDTH,
    height: MODAL_HEIGHT,
    borderTopLeftRadius: DEFINED_SPACING,
    borderTopRightRadius: DEFINED_SPACING,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderColor: colors.sideDrawerBackgroundColorV2,
    padding: DEFINED_SPACING,
    paddingBottom: Device.insetBottom || DEFINED_SPACING
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContentContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: DEFINED_SPACING,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    marginTop: DEFINED_SPACING
  } as ViewStyle,

  CurrentChipsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: DEFINED_SPACING
  } as ViewStyle,

  Header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8
  } as ViewStyle,

  TopUpIcon: {
    height: 24,
    width: 24,
    flexDirection: 'row'
  } as ViewStyle,

  TopUpArrow: {
    position: 'relative',
    bottom: -18,
    left: -6
  },

  HeaderText: {
    color: colors.modalHeaderTextColor,
    fontFamily: fonts.medium,
    fontSize: DEFINED_SPACING,
    includeFontPadding: false
  } as TextStyle,

  CurrentChipsText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  CurrentChipsValue: {
    textAlign: 'center',
    fontSize: 14,
    color: colors.palette.orange,
    fontFamily: fonts.semibold
  } as TextStyle,

  CheckBoxContainer: {
    padding: 4,
    backgroundColor: colors.palette.black0E1,
    paddingRight: 6,
    borderRadius: 4,
    marginRight: 0,
    marginLeft: 0,
    marginTop: 0,
    marginBottom: 0
  } as ViewStyle,

  CheckBoxText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyE6E,
    marginLeft: 4,
    marginRight: 0,
    padding: 0
  } as TextStyle,

  MaxLabelStyle: {
    top: -35,
    right: -10.5,
    backgroundColor: colors.palette.blue141,
    paddingHorizontal: 0,
    ...Platform.select({
      android: {
        paddingVertical: 0
      },
      ios: {
        paddingVertical: 6
      }
    }),
    borderRadius: 5
  } as ViewStyle,

  LabelTextStyle: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium
  } as TextStyle,

  RangeSliderContainer: {
    marginTop: 16
  } as ViewStyle,

  SliderStyles: {
    height: 6
  } as ViewStyle,

  MainActionButton: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: DEFINED_SPACING,
    paddingVertical: 14,
    backgroundColor: colors.palette.green0F
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textTransform: 'capitalize'
  } as TextStyle,

  DisplayTextContainer: {
    width: '100%',
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderRadius: DEFINED_SPACING,
    padding: DEFINED_SPACING,
    height: 100,
    justifyContent: 'center'
  } as ViewStyle,

  DisplayText: {
    color: colors.palette.greyBDB,
    fontSize: 14,
    fontFamily: fonts.regular
  } as TextStyle
})
