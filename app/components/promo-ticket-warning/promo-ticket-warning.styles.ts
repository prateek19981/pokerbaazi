import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  PromoTicketWrap: {
    paddingHorizontal: 7,
    paddingBottom: 7,
    paddingTop: 15,
    marginTop: -10,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    zIndex: -1,
    backgroundColor: colors.palette.goldD0,
    borderColor: colors.palette.goldD0
  } as ViewStyle,

  PromoTicketText: {
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle
})
