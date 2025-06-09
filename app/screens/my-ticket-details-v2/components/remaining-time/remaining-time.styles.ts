import { ViewStyle, TextStyle, ImageStyle, StyleSheet } from 'react-native'
import { colors } from '@theme'
import { fonts } from '@theme'

const IMAGE_SIZE = 16

export const styles = StyleSheet.create({

  TicketExpiryContainer: {
    paddingVertical: 8,
    backgroundColor: colors.palette.greenECF,
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.greenB5D
  } as ViewStyle,

  TicketExpiryText: {
    color: colors.palette.green0F,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  TicketExpiryDays: {
    color: colors.palette.green0F,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  TimerIcon: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  } as ImageStyle

})