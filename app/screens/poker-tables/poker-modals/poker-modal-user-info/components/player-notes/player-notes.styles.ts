import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

const NOTES_HEIGHT = 80

export const styles = StyleSheet.create({
  NotesContainer: {
  } as ViewStyle,

  NotesInput: {
    minHeight: NOTES_HEIGHT,
    maxHeight: NOTES_HEIGHT,
    height: NOTES_HEIGHT,
    backgroundColor: colors.palette.blue842,
    borderRadius: 4,
    margin: 5,
  } as ViewStyle,

  NotesPlaceholder: {
    color: colors.palette.white,
    fontSize: 14,
    minHeight: NOTES_HEIGHT,
    fontFamily: fonts.regular,
    marginHorizontal: Device.horizontalScale(10),
    marginVertical: Device.verticalScale(5),
  } as TextStyle,

  NotesPlaceholderEmpty: {
    color: colors.palette.grey83,
  } as TextStyle,

  StaticText: {
    color: colors.palette.grey9A,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginLeft: 16,
    marginBottom: Device.horizontalScale(5),
  } as TextStyle,

  ColorContainer: {
    margin: 15,
    height: 32,
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  NoColorImage: {
    height: 32,
    width: 32,
  },

  ColorTag: {
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ColorTickImage: {
    height: 32,
    width: 32,
  },
})
