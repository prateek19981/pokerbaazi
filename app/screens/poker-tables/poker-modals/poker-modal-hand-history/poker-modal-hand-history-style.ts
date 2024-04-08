import { StyleSheet, TextStyle, ViewStyle, ImageStyle, StatusBar } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    width: MODAL_WIDTH,
    backgroundColor: colors.modalBackgroundColor,
  } as ViewStyle,

  SafeAreaContainer: {
    height: '100%',
    backgroundColor: colors.modalHeaderBackgroundColor,
    paddingTop: Device.isAndroid ? StatusBar.currentHeight : Math.max(Device.insetTop, 20)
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

  CardHistoryContainer: {
    flexDirection: "row"
  } as ViewStyle,

  HeaderTextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingRight: 8,
    paddingLeft: 14,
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
    backgroundColor: colors.modalHeaderBackgroundColor,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    flexDirection: 'row',
    marginBottom: 2
  } as ViewStyle,

  StakeContainer: {
    marginLeft: 14,
    marginBottom: Device.isIOS ? 8 : 0,
    justifyContent: 'flex-end',
  } as ViewStyle,

  StakeText: {
    color: colors.palette.greyCC,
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
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.medium,
  } as TextStyle,

  FullFex: {
    flex: 1,
  } as ViewStyle,

  RowDirectionBox: {
    flexDirection: 'row'
  } as ViewStyle,

  Tab: {
    height: '100%'
  } as ViewStyle,

  TabContainer: {
    flex: 1,
    flexDirection: 'row',
  } as ViewStyle,

  TabLabelContainer: {
    justifyContent: 'center',
    flex: 1
  } as ViewStyle,

  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 3,
    backgroundColor: colors.modalHeaderBackgroundColor
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  BlueBarView: {
    backgroundColor: colors.palette.blueE7,
    width: 53,
    height: 3,
    position: 'absolute',
    bottom: 0,
  },

  TabItems: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4
  } as ViewStyle,

  FooterContainer: {
    flexDirection: 'row',
    height: 60 + Device.insetBottom / 2,
    paddingHorizontal: 32,
    backgroundColor: colors.modalHeaderBackgroundColor,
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

  Center: {
    height: Device.windowHeight / 2 + 80,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'none'
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

})
