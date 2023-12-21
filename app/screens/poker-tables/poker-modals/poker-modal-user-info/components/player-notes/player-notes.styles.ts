import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  NotesContainer: {
    height: Device.verticalScale(120),
  } as ViewStyle,

  NotesInput: {
    backgroundColor: colors.palette.blue842,
    borderRadius: 4,
    margin: Device.horizontalScale(5),
  } as ViewStyle,

  NotesPlaceholder: {
    color: colors.palette.white,
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginHorizontal: Device.horizontalScale(10),
    marginVertical: Device.verticalScale(5),
    minHeight: Device.verticalScale(100)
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
