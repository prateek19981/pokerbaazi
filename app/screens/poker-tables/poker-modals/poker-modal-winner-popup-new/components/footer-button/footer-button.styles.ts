import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 130,
    backgroundColor: colors.palette.green04,
    borderWidth: 1,
    borderColor: colors.palette.grey393939,
    height: '100%',
    borderRadius: 8
  } as ViewStyle,

  Icon: {
    width: 16,
    height: 16,
    marginRight: 8,
    tintColor: colors.palette.white
  } as ImageStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle
})
