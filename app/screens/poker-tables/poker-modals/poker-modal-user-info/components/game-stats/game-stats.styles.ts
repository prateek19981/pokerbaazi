import { colors } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  StatisticContainer: {
    height: STATS_CONTAINER_HEIGHT,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle
})
