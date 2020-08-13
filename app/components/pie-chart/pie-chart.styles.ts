import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = StyleSheet.create({
  Gauge: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  GaugeText: {
    color: colors.palette.black,
    fontFamily: fonts.regular,
    fontSize: 19,
  },
})
