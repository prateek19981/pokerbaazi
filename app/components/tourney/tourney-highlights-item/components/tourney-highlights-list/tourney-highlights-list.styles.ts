import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  ViewAllContainer: {
    paddingRight: 16,
    paddingLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  MoreEventsText: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  ViewAllButtonContainer: {
    backgroundColor: colors.palette.green0F,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginTop: 6,
  } as ViewStyle,

  ViewAllButtonText: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.bold,
  } as TextStyle,

})
