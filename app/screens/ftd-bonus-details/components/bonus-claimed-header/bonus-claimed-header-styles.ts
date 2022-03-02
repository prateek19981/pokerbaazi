import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ClaimedImage: {
    height: 78,
    width: 78,
  },
  ClaimedBonusText: {
    fontSize: 32,
    lineHeight: 40,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    marginBottom: 8,
    marginTop: 12,
  },
  ClaimedTextImage: {
    width: 215,
    height: 17,
  },
  BgImage: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 370,
    height: 230,
  },
})
