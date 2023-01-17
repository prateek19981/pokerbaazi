import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, palette } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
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
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  InfoContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 20,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between',
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'center'
  } as TextStyle,

  InfoText: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 11,
    textAlign: 'center'
  } as TextStyle,

  NoteText: {
    fontFamily: fonts.regular,
    color: colors.palette.redC6B,
    fontSize: 10,
    lineHeight: 13,
    marginBottom: 11,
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
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyC3 : colors.palette.greyFC,
    fontSize: 14,
    marginBottom: 24
  } as TextStyle,

  ListItemLabelText: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black00,
    fontSize: 16,
    marginBottom: 16
  } as TextStyle,
})
