import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WaveBar: {
    height: 1,
    width: 4,
    backgroundColor: colors.palette.blue82,
    marginHorizontal: 2,
  },

})
