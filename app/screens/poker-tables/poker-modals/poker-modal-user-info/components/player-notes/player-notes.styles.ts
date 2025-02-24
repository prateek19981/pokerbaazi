import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { USER_INFO_NOTES_CONTAINER_HEIGHT } from '../../../constants.ts'

const NOTES_HEIGHT = 80

export const styles = StyleSheet.create({
  NotesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    height: USER_INFO_NOTES_CONTAINER_HEIGHT
  } as ViewStyle,

  NotesInput: {
    minHeight: NOTES_HEIGHT,
    maxHeight: NOTES_HEIGHT,
    height: NOTES_HEIGHT,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 12
  } as ViewStyle,

  NotesPlaceholder: {
    color: colors.palette.white,
    fontSize: 12,
    minHeight: NOTES_HEIGHT,
    fontFamily: fonts.medium,
    marginHorizontal: 12,
    marginVertical: 12
  } as TextStyle,

  NotesPlaceholderEmpty: {
    color: colors.palette.gre7A7
  } as TextStyle,

  StaticText: {
    marginTop: 12,
    color: colors.palette.gre7A7,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  ColorContainer: {
    marginTop: 12,
    justifyContent: 'space-between',
    flexDirection: 'row'
  } as ViewStyle,

  NoColorImage: {
    height: 32,
    width: 32
  } as ImageStyle,

  ColorTag: {
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ColorTickImage: {
    height: 32,
    width: 32
  } as ImageStyle
})
