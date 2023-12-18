import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'
import { Device } from '@utils'

const leaderboardContainerHeight = Device.isIOS ? 105 : 85

export const styles = StyleSheet.create({
  MainContainer: {
    width: MODAL_WIDTH,
    backgroundColor: colors.modalBackgroundColor,
    height: Device.screenHeight,
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeaderboardContainer: {
    flex: 1,
  },

  Modal: {
    zIndex: Z_INDEX_MODALS.CHAT,
  } as ViewStyle,

  CloseOptionModal: {
    justifyContent: 'flex-end',
    height: Device.screenHeight - leaderboardContainerHeight,
    paddingHorizontal: 25,
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end',
  } as ViewStyle,

  ModalSheetStyle: {
    width: MODAL_WIDTH,
    height: Device.screenHeight - leaderboardContainerHeight,
  } as ViewStyle,

  BalanceChips: {
    marginLeft: 15,
  } as TextStyle,

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  } as ViewStyle,

  Bar: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
    marginTop: 8,
  } as ViewStyle,

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 13,
  } as ViewStyle,

  AddOnButton: {
    height: 41,
    width: 136,
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  AddOnButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  AddOnText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 7,
    padding: 0,
  } as TextStyle,

  AddOnContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 45,
  } as ViewStyle,

  Container: {
    height: 333,
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  } as ViewStyle,
})
