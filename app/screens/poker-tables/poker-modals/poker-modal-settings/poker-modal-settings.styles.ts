import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    borderBottomWidth: 2,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    borderBottomColor: colors.palette.black212A
  } as ViewStyle,

  Tabs: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TabItemsSel: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginBottom: 4
  } as TextStyle,

  TabItemsUnsel: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grayBE,
    marginBottom: 4
  } as TextStyle,

  BlueBarView: {
    backgroundColor: colors.palette.blue33A,
    width: '80%',
    height: 2,
    position: 'absolute',
    bottom: -2,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.SETTING
  } as ViewStyle,

  ModalContainer: {
    position: 'absolute',
    height: 550,
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  Container: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    height: '100%',
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    paddingTop: 16,
    paddingBottom: 23,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.greyF2,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    marginLeft: 8
  } as TextStyle,

  ScrollViewContainer: {
    marginBottom: 120
  } as ViewStyle,

  ContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderTopColor: colors.palette.white15,
    borderTopWidth: 1
  } as ViewStyle,

  OtherSettingsText: {
    fontSize: 14,
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    marginBottom: 8
  } as TextStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 11
  } as ViewStyle,

  ItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle,

  SwitchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }]
  } as ViewStyle,

  ItemDesc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    marginVertical: -8,
    fontSize: 10
  } as TextStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})
