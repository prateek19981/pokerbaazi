import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.greyF2,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 10,
    paddingBottom: 50,
  } as ViewStyle,

  DragButton: {
    backgroundColor: colors.palette.grey9D,
    width: 25,
    height: 5,
    borderRadius: 3,
    alignSelf: 'center'
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    paddingTop: 20,
    paddingBottom: 0,
    paddingHorizontal: 10
  } as ViewStyle,

  KycImage: {
    width: 160,
    height: 160,
    borderRadius: 3,
  } as ImageStyle,

  DetailsContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-evenly'
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.black00,
    fontFamily: fonts.medium,
    fontSize: 18
  } as TextStyle,

  InlineImage: {
    width: 15,
    height: 15,
  } as ImageStyle,

  DescriptionTextBold: {
    color: colors.palette.grey777,
    fontFamily: fonts.medium,
    fontSize: 10
  } as TextStyle,

  DescriptionText: {
    color: colors.palette.grey777,
    fontFamily: fonts.regular,
    fontSize: 10
  } as TextStyle,

  CheckBoxContainer: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    padding: 0,
    marginLeft: 0,
  } as ViewStyle,

  CheckBoxText: {
    color: colors.palette.black00,
    fontFamily: fonts.regular,
    fontSize: 10,
    marginLeft: 5
  } as TextStyle,

  VerifyButtonContainer: {
    alignSelf: 'center'
  } as ViewStyle,

  VerifyButton: {
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  VerifyButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    paddingHorizontal: 25,
  } as TextStyle,

  DisclaimerContainer: {
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    marginBottom: 15,
    marginTop: 7,
    backgroundColor: colors.palette.greyEDE,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.goldFB,
    borderRadius: 2,
    alignItems: 'center',
    paddingVertical: 5,
  } as ViewStyle,

  NoteBold: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.greyD4D,
    paddingHorizontal: 5
  } as TextStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyD4D,
    marginRight: 15
  } as TextStyle
})
