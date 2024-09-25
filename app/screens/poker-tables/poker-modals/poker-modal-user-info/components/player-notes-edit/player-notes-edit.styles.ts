import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../../../constants'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Flex: {
    flex: 1
  } as ViewStyle,

  OuterContainer: {
    height: Device.screenHeight,
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.USER_INFO_NOTES_EDIT
  } as ViewStyle,

  NotesInputContainer: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    paddingTop: Device.statusBarHeight,
    borderBottomRightRadius: 24,
    borderBottomLeftRadius: 24,
    paddingBottom: 20
  } as ViewStyle,

  NotesHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6
  } as ViewStyle,

  UserDetailText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  NotesTextInput: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 4,
    marginTop: 5,
    marginHorizontal: 7,
    height: 145
  } as ViewStyle,

  Input: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    padding: 0,
    margin: 10
  } as TextStyle,

  StaticNoteText: {
    marginTop: 12,
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 14,
    textAlign: 'center'
  } as TextStyle,

  CancelSaveButton: {
    height: 35,
    width: 115,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    alignSelf: 'center'
  } as ViewStyle,

  CancelButton: {
    backgroundColor: colors.palette.orange15
  } as ViewStyle,

  SaveButton: {
    backgroundColor: colors.palette.green4E,
    marginLeft: 23
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle
})
