import React, { useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CheckBox } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './filters.styles'

const rewardTypeFilters = [
  { key: 'rcb', title: 'RCB' },
  { key: 'rcc', title: 'RCC' },
  { key: 'ticket', title: 'Ticket' },
  { key: 'commission', title: 'Commission' },
]

export const RewardTypeFilter = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { recentClaimsFiltersEdited, updateClaimsFilters } = store.PersonalisedTargetStore

  const onFilterPress = useRef((key, value) => {
    updateClaimsFilters({ [key]: value })
    updateClaimsFilters({ 'type': key })
  }).current

  return (
    <View style={styles.GameFormatContainer}>
      {
        rewardTypeFilters.map(filter => {
          return (
            <CheckBox
              key={filter.key}
              title={filter.title}
              textStyle={styles.SelectionTitle}
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checkedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              uncheckedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              checked={recentClaimsFiltersEdited[filter.key]}
              containerStyle={styles.CheckBoxContainerStyle}
              onPress={() => onFilterPress(filter.key, !recentClaimsFiltersEdited[filter.key])}
            />
          )
        })
      }
    </View>
  )
})
