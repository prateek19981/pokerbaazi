import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    alignItems: 'center'
  } as ViewStyle,

  Container: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    borderColor: colors.modalBorderColor,
    width: POPUP_WIDTH,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingBottom: Device.insetBottom || 14
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Header: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    alignItems: 'center'
  } as ImageStyle,

  RunItTwiceContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  HeaderText: {
    color: colors.modalHeaderTextColor,
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 24,
    includeFontPadding: false
  } as TextStyle,

  HeaderSmallText: {
    color: colors.modalHeaderTextColor,
    fontFamily: fonts.medium,
    fontSize: 13,
    marginVertical: 10,
    lineHeight: 18
  } as TextStyle,

  ContentText: {
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    includeFontPadding: false
  } as TextStyle,

  ContentHeader: {
    fontFamily: fonts.bold
  } as TextStyle,

  ContentHeaderSmall: {
    fontFamily: fonts.bold,
    fontSize: 10
  } as TextStyle,

  ButtonContainer: {
    backgroundColor: colors.modalButtonPositiveBackgroundColor,
    flex: 1,
    minWidth: 140,
    height: 40,
    marginHorizontal: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    color: colors.modalButtonTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    padding: 0,
    includeFontPadding: false
  } as TextStyle,

  ConfigureButton: {
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4
  } as ViewStyle,

  ConfigureButtonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.white06
  } as TextStyle,

  ContentContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    marginVertical: 6
  } as ViewStyle,

  ContentDescription: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'flex-start'
  } as ViewStyle,

  Image: {
    marginRight: 16
  } as ImageStyle,

  ModalContentContainer: {
    marginHorizontal: 16,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 16,
    marginBottom: 16
  } as ViewStyle,

  Description: {
    marginVertical: 12
  } as ViewStyle,

  NoteContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: colors.noteSeparatorColor,
    padding: 16
  } as ViewStyle,

  SingleNoteContainer: {
    flex: 1
  } as ViewStyle,

  MultipleNotesContainer: {
    paddingHorizontal: 12,
    flex: 1
  } as ViewStyle,

  SingleBulletAndNoteContainer: {
    flexDirection: 'row',
    paddingBottom: 4
  } as ViewStyle,

  Bullet: {
    width: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12
  },

  NoteHeading: {
    color: colors.noteHeadingTextColor,
    fontFamily: fonts.medium,
    width: 36,
    fontSize: 12
  } as TextStyle,

  Note: {
    color: colors.noteHeadingTextColor,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ButtonsContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SubFooterText: {
    marginBottom: 10,
    marginHorizontal: 16,
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'left',
    includeFontPadding: false,
    lineHeight: 16
  } as TextStyle,

  SubHeaderText: {
    marginTop: 10,
    marginHorizontal: 16,
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'left',
    includeFontPadding: false,
    lineHeight: 20
  } as TextStyle

})
