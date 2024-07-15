import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    bottom: 15,
    left: 0,
    right: 0,
  } as ViewStyle,

  PaginationActiveDot: {
    backgroundColor: colors.palette.white,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  } as ViewStyle,

  PaginationInActiveDot: {
    backgroundColor: colors.palette.transparent,
    borderColor: colors.palette.white,
    borderWidth: 1,
    height: 10,
    width: 10,
    borderRadius: 10,
    marginHorizontal: 3
  } as ViewStyle,

})
