import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  QuestionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 10,
  } as ViewStyle,

  QuestionNumberContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  QuestionNumberText: {
    fontFamily: fonts.regular,
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.grey65
  } as TextStyle,

  TotalQuestionsText: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey65,
    alignContent: 'flex-end'
  } as TextStyle,

  QuestionTextContainer: {
    marginTop: 14,
    paddingHorizontal: 22,
  } as ViewStyle,

  QuestionText: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 18,
    lineHeight: 20,
    color: colors.palette.blue2D
  } as TextStyle,

  ImageContainer: {
    marginVertical: 40,
    marginHorizontal: 22,
    backgroundColor: colors.palette.black,
    borderRadius: 4,
    overflow: 'hidden'
  } as ViewStyle,

  VideoContent: {
    height: Device.horizontalScale(211)
  } as ViewStyle,

  VideoContainer: {
    width: '100%',
    marginVertical: 40,
    backgroundColor: colors.palette.black,
    borderRadius: 4,
    overflow: 'hidden'
  } as ViewStyle,

  Image: {
    width: '100%',
    height: 156,
    borderRadius: 10
  } as ImageStyle,

  VideoErrorMessage: {
    backgroundColor: colors.palette.white,
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,

  OptionsContainer: {
    paddingHorizontal: 22,
  } as ViewStyle,

  SolutionContainer: {
    borderRadius: 4,
    backgroundColor: colors.palette.greenEC,
    marginTop: 60,
    marginHorizontal: 22,
    paddingHorizontal: 21,
    paddingTop: 16,
    paddingBottom: 44
  } as ViewStyle,

  SolutionHeading: {
    fontFamily: fonts.regular,
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.green6F,
    paddingBottom: 12
  } as TextStyle,

  SolutionText: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 20,
    color: colors.palette.grey41
  } as TextStyle,

  Option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    minHeight: 56,
    marginVertical: 6
  },

  OptionNumber: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
    height: 24,
    marginRight: 14,
    marginLeft: 15,
    backgroundColor: colors.palette.blue4506,
    borderRadius: 12
  } as ViewStyle,

  OptionsTextContainer: {
    flex: 1,
    paddingVertical: 16,
    paddingRight: 10
  } as ViewStyle,

  OptionNumberText: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.grey65,
  } as TextStyle,

  TagContainer: {
    width: 70,
    height: 20,
    backgroundColor: colors.palette.green6F,
    borderRadius: 4,
    justifyContent: 'center',
    position: 'absolute',
    top: -6,
    right: 18
  } as ViewStyle,

  TagText: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle,

  LottieView: {
    height: 24,
    width: 24,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  OptionsText: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 20,
    color: colors.palette.grey41
  } as TextStyle,

  BottomButtons: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginLeft: 22,
    marginRight: 30,
    marginTop: 50,
    marginBottom: 20
  } as ViewStyle,

  BackButtonContainer: {
  } as ViewStyle,

  BackButton: {
    height: 50,
    width: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    marginRight: 13,
    borderWidth: 1,
    borderColor: colors.palette.grey65
  } as ViewStyle,

  ButtonContainer: {
    flex: 1
  } as ViewStyle,

  Button: {
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 1
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    fontWeight: '500',
    color: colors.palette.blue04,
    fontSize: 16,
    lineHeight: 20
  } as TextStyle,

  ButtonDisabled: {
    backgroundColor: colors.palette.white
  } as ViewStyle
})
