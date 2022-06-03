import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ModalContainer: {
  } as ViewStyle,

  Container: {
    // marginBottom: 500
  } as ViewStyle,

  AlertIconContainer: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1
  } as ViewStyle,

  AlertInfoContainer: {
    marginTop: 38,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  InfoContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 20,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between'
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
  } as TextStyle,

  InfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 11,
    textAlign: 'center'
  } as TextStyle,

  NoteText: {
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7,
    fontSize: 10,
    lineHeight: 13,
    textAlign: 'center'
  } as TextStyle,

  ButtonWrapper: {
    flexDirection: 'row'
  } as ViewStyle,

  ButtonsBetweenMargin: {
    marginLeft: 20
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,

  MessageListContainer: {
    width: '100%',
    maxHeight: Device.verticalScale(300)
  } as ViewStyle,

  ListItemWrapper: {
    marginBottom: 15
  } as ViewStyle,

  ListItemDescriptionText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    fontSize: 14
  } as TextStyle,

  ListItemLabelText: {
    fontFamily: fonts.medium,
    color: colors.palette.greyB3,
    fontSize: 12,
    marginBottom: 3
  } as TextStyle,

  NoteContainer: {
    marginTop: 20,
    backgroundColor: colors.palette.greyF2,
    minHeight: 24,
    borderRadius: 4,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  CancelButton: {
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.white,
    borderWidth: 1
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.grey646,
  } as TextStyle
})
