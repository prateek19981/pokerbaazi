import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 13,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: colors.palette.black02
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  ImageContainer: {
    height: 85,
    width: 85,
  } as ViewStyle,

  Image: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  DetailContainer: {
    flex: 1,
    width: 180,
    marginHorizontal: 12,
    flexDirection: 'column',
    justifyContent: 'space-between',
  } as ViewStyle,

  Title: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 20
  } as TextStyle,

  QuestionCount: {
    fontSize: 14,
    lineHeight: 16,
    opacity: 0.7,
    color: colors.palette.grey41
  } as TextStyle,

  Status: {
    fontSize: 16,
    marginTop: 9,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue28,
  } as TextStyle,
})
