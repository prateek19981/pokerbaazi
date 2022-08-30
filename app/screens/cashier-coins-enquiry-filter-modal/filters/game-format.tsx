import React, { useRef } from 'react'
import { View } from 'react-native'

import { CheckBox } from '@components'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './filters.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const gameFormatFilters = [
  { key: 'gameFormatCashGame', title: 'Cash' },
  { key: 'gameFormatZoom', title: 'Flash' }
]

export const GameFormatFilter = observer(() => {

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
        gameFormatFilters.map(filter => (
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
        ))
      }
    </View>
  )
})
