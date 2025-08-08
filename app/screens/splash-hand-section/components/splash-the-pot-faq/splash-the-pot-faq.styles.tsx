import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({

  FAQContainer: {
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 30
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  TitleContainer: {
    marginLeft: 10,
    paddingBottom: 10
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontWeight: '500'
  } as TextStyle,

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QuestionText: {
    marginLeft: 10,
    color: colors.palette.grey373,
    fontSize: 14,
    fontWeight: '500',
    width: Device.screenWidth - 32 - 62
  } as TextStyle,

  ExpandIcon: {
    marginRight: 16,
    transform: [{ rotate: '90deg' }]
  } as ViewStyle,

  AnswerContainer: {
    paddingBottom: 10,
    borderBottomWidth: 0,
    borderColor: colors.palette.greyE2
  } as ViewStyle,

  AnswerText: {
    marginLeft: 10,
    color: colors.palette.black80,
    fontSize: 14
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular
  } as TextStyle,

  VideoContainer: {
    height: Device.horizontalScale(190),
    marginBottom: 18
  } as ViewStyle,

  VideoErrorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black
  } as ViewStyle,

  VideoLoading: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.black
  } as ViewStyle

}))
