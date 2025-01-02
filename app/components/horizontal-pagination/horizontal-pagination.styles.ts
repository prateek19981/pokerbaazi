import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ActionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.grayBD,
    borderWidth: 1.5,
    borderRadius: 8,
    width: 32,
    height: 32
  } as ViewStyle,

  RotateIcon: {
    transform: [
      {
        rotate: '270deg'
      }
    ]
  } as ViewStyle,

  DisabledActionButton: {
    borderColor: colors.palette.grayBE,
    opacity: 0.4
  } as ViewStyle,

  PaginationContainer: {
    width: '82%',
    alignItems: 'center'
  },

  SelectedButton: {
    borderColor: colors.palette.blue1A62,
    borderRadius: 4,
    backgroundColor: colors.palette.blue2SK
  } as ViewStyle,

  PaginationNumber: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.grayBD
  } as TextStyle,

  PaginationBlock: {
    marginHorizontal: 5
  } as ViewStyle,

  Seperator: {
    width: 5
  } as ViewStyle,

  SelectedNumber: {
    color: colors.palette.blue1A62
  } as TextStyle
})
