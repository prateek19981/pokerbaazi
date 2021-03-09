import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle, TextStyle } from 'react-native'

export const styles = StyleSheet.create({
  OpenTable: {
    position: 'absolute',
    flexDirection: 'row',
    height: 32,
    borderRadius: 20,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black1F,
    shadowColor: colors.palette.black4D,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
  } as ViewStyle,

  OpenTableText: {
    color: colors.palette.whiteFF,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 16,
    marginRight: 6,
  } as TextStyle,
})
