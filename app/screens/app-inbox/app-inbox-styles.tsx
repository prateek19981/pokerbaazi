import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@components'

export const styles = StyleSheet.create({
  ContainerStyle: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.white,
  },

  FlatlistStyle: {
    width: '100%',
    flex: 1,
    backgroundColor: colors.palette.white,
  },

  ContentContainerStyle: {
    paddingBottom: 40
  },

})
