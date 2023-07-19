import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    width: MODAL_WIDTH,
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  SafeAreaContainer: {
    height: '100%',
    backgroundColor: colors.palette.black1C,
  } as ViewStyle,

  AbsoluteCenter: {
    position: 'absolute',
    top: 0,
    bottom: 40,
    right: 0,
    left: 0,
    alignSelf: 'center',
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.HAND_HISTORY
  } as ViewStyle,

  Icon: {
    height: 30,
    width: 30,
    resizeMode: 'contain'
  } as ImageStyle,

  HeaderTextContainer: {
    flexDirection: 'row',
    marginLeft: Device.horizontalScale(71),
    marginBottom: 16,
  } as ViewStyle,

  HeaderText: {
    marginTop: 4,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 23,
    marginLeft: 6,
  } as TextStyle,

  HeaderContainer: {
    // height: 95,
    // paddingTop: 20,
    backgroundColor: colors.palette.black1C,
    justifyContent: 'space-between',
    borderBottomWidth: 1
  } as ViewStyle,

  HeaderInfoContainer: {
    flexDirection: 'row',
    marginBottom: 2
  } as ViewStyle,

  StakeContainer: {
    marginLeft: 14,
    marginBottom: Device.isIOS ? 8 : 0,
    justifyContent: 'flex-end',
  } as ViewStyle,

  StakeText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular,
  } as TextStyle,

  IdContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginRight: 8,
    marginBottom: Device.isIOS ? 8 : 0,
  } as ViewStyle,

  IdText: {
    color: colors.palette.grey82,
    fontSize: 11,
    fontFamily: fonts.regular,
  } as TextStyle,

  TabContainer: {
    flex: 1,
  } as ViewStyle,

  FooterContainer: {
    flexDirection: 'row',
    height: 60 + Device.insetBottom / 2,
    paddingHorizontal: 32,
    backgroundColor: colors.palette.black1C,
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  RecordText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  FooterActionContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  totalHistoryWrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  }as ViewStyle,

  RecordHelper: {
    width: Device.screenWidth * 0.33,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  RecordHelperText: {
    color: colors.palette.grey9E,
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  HandReplayButton: {
    position: 'absolute',
    bottom: 56,
    left: 16,
  } as ViewStyle,

})
