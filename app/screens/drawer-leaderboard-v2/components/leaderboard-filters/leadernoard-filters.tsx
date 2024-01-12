import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { LeaderboardFiltersProps } from '../../types'
import { styles } from './leaderboard-filters.styles'
import { CustomText } from '@components'

export const LeaderboardFilters: React.FC<LeaderboardFiltersProps> = ({ title, subtitle, selected, handlePress, height, width }) => {
  const handleOnPress = (): void => {
    handlePress(title)
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[selected ? styles.SelectedFilter : styles.UnselectedFilter, { height, width }]}
      onPress={handleOnPress}
    >
      <CustomText style={selected ? styles.SelectedText : styles.UnselectedText}>{title}</CustomText>
    </TouchableOpacity>
  )
}
