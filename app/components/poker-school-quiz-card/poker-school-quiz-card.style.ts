import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  QuizContainer: {
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    paddingLeft: 13.1,
    paddingRight: 10.6,
    paddingVertical: 12.74,
    borderRadius: 10,
    margin: 2,
    // marginHorizontal: 6
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  Image: {
    height: 83.52,
    width: 83.52,
  } as ImageStyle,

  DetailContainer: {
    flex: 1,
    width: 180,
    marginHorizontal: 12,
    flexDirection: 'column',
    justifyContent: 'space-between',
  } as ViewStyle,

  Title: {
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  QuestionCount: {
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.5,
    color: colors.palette.grey41
  } as TextStyle,

  Status: {
    fontSize: 12,
    marginTop: 9,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue28,
  } as TextStyle,
})
