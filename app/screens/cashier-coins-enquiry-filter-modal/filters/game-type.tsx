import React, { useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CheckBox, Icon } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './filters.styles'

const gameTypeFilters = [
  { key: 'gameTypeTexas', title: 'Texas' },
  { key: 'gameTypePlo4', title: 'PLO 4' },
  { key: 'gameTypePlo5', title: 'PLO 5' },
  { key: 'gameTypePlo6', title: 'PLO 6' },
]

export const GameTypeFilter = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { coinEnquiryFiltersEdited } = store.UserStore

  const onFilterPress = useRef((key, value) => {
    store.UserStore.updateFilters({ [key]: value })
  }).current

  return (
    <View style={styles.GameFormatContainer}>
      {
        gameTypeFilters.map(filter => {
          return (
            <CheckBox
              key={filter.key}
              title={filter.title}
              textStyle={styles.SelectionTitle}
              checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checkedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              uncheckedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              checked={coinEnquiryFiltersEdited[filter.key]}
              containerStyle={styles.CheckBoxContainerStyle}
              onPress={() => onFilterPress(filter.key, !coinEnquiryFiltersEdited[filter.key])}
            />
          )
        })
      }
    </View>
  )
})
