import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  ChatContentContainer: {
    paddingBottom: 100,
  } as ViewStyle,

  FlexOne: {
    flex: 1,
  } as ViewStyle,

  MainContainer: {
    width: MODAL_WIDTH,
    backgroundColor: colors.modalBackgroundColor,
    height: Device.screenHeight,
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.CHAT,
  } as ViewStyle,

  FlatListContainerStyle: {
    justifyContent: 'flex-end',
    flex: 1,
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end',
  } as ViewStyle,

  SelfBalloon: {
    backgroundColor: colors.palette.blue,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 0,
  } as ViewStyle,

  InvertedEmptyListComponent: {
    transform: [{ scaleY: -1 }],
  } as ViewStyle,

  ReplySection: {
    display: 'flex'
  } as ViewStyle,

  Row: { flexDirection: 'row' },

  AnimatedProgress: {
    backgroundColor: colors.palette.white,
    borderRadius: 20,
  },

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HeaderStyle: {
    position: 'absolute',
    width: MODAL_WIDTH,
    top: 0,
    right: 0,
    paddingTop: Device.statusBarHeight,
    height: 40 + Device.statusBarHeight,
    paddingBottom: 10,
    paddingHorizontal: 10,
    paddingRight: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderStyleAndroid: {
    backgroundColor: colors.palette.black75,
  } as ViewStyle,

  BlurView: {
    position: 'absolute',
    width: MODAL_WIDTH,
    paddingTop: Device.statusBarHeight,
    height: 40 + Device.statusBarHeight,
  } as ViewStyle,

  TipContainer: {
    width: MODAL_WIDTH - 70,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TipImage: {
    width: 30,
    height: 30,
  },

  TipTextStyle: {
    flex: 1,
    color: colors.palette.greyCC,
    fontSize: 11,
  } as TextStyle,

  ChatActionIcon: {

  } as ViewStyle,

  MutedContainer: {
    backgroundColor: colors.palette.black00,
    paddingVertical: 10,
    paddingHorizontal: 10,
  } as ViewStyle,

  MutedTextStyle: {
    color: colors.palette.greyCC,
    fontSize: 11,
  } as TextStyle
})
