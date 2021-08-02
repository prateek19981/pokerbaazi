import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RemoveEditButtonContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  RemoveButtonContainer: {

  } as ViewStyle,

  RemoveButton: {
    height: 42,
    width: 100,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 0.7,
  } as ViewStyle,

  RemoveButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  EditButtonContainer: {
    marginLeft: 6,
  } as ViewStyle,

  EditButton: {
    height: 42,
    width: 74,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 0.7,
  } as ViewStyle,

  EditButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,
})
