import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginHorizontal: 6,
  } as ViewStyle,

  InnerContainer: {
    flex: 1,
    width: 268,
    backgroundColor: colors.palette.greyEBF,
    alignContent: 'center',
    borderRadius: 4,
    padding: 12,
  } as ViewStyle,

  ProficiencyContainer: {
    alignItems: 'flex-start'
  } as ViewStyle,

  ProficiencyTag: {
    fontWeight: '400',
    fontSize: 10,
    lineHeight: 15,
    backgroundColor: colors.palette.white,
    height: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 2,
    color: colors.palette.grey41,
  } as TextStyle,

  Title: {
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
    marginTop: 15,
    color: colors.palette.grey41,
  } as TextStyle,

  QuizCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  } as ViewStyle,

  QuizCount: {
    fontSize: 12,
    lineHeight: 20,
    marginLeft: 14,
    color: colors.palette.grey41,
  } as TextStyle,

  LanguageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 12
  } as ViewStyle,

  Thumbnail: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  BottomLineOne: {
    backgroundColor: colors.palette.greyE1E,
    height: 4,
    marginHorizontal: 10,
    marginTop: 2,
  } as ViewStyle,

  BottomLineTwo: {
    backgroundColor: colors.palette.greyE1E,
    height: 4,
    marginHorizontal: 20,
    marginTop: 2,
  } as ViewStyle,

  ImageContainer: {
    width: 244,
    height: 128,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12
  } as ViewStyle,

  PlayIcon: {
    position: 'absolute'
  } as ViewStyle,

})
