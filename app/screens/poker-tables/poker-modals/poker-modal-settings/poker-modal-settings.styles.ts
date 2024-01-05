import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TabContainer: {
    flexDirection: 'row',
    height: 43,
    backgroundColor: colors.modalHeaderBackgroundColor,
  } as ViewStyle,

  Tabs: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabItems: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  BlueBarView: {
    backgroundColor: colors.palette.blueE7,
    width: '80%',
    height: 3,
    position: 'absolute',
    bottom: 0,
    borderRadius: 2,
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.SETTING,
  } as ViewStyle,

  ModalContainer: {
    position: 'absolute',
    height: 550,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.modalBackgroundColor,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    height: '100%',
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    paddingVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 8,
  } as TextStyle,

  // ----------------------------------------------------------------------------

  ScrollViewContainer: {
    marginBottom: 120,
  } as ViewStyle,

  ContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderTopColor: colors.palette.white15,
    borderTopWidth: 1,
  } as ViewStyle,

  OtherSettingsText: {
    fontSize: 14,
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    marginBottom: 8,
  } as TextStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 11,
  } as ViewStyle,

  ItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  SwitchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  } as ViewStyle,

  ItemDesc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    marginVertical: -8,
    fontSize: 10,
  } as TextStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
})
