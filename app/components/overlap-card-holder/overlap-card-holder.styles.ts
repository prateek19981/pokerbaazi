import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  cardIcon: {
    width: 24,
    height: 37,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.palette.greyEDE
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
  } as ViewStyle,

  CardsContainer: {
    flexDirection: 'row',
    height: 37
  } as ViewStyle
})
