import React, { memo, useMemo, useRef } from 'react'
import { CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { SHOTS_LOGO_HEIGHT, styles } from './stats-filters.styles'
import { View } from 'react-native'
import { colors } from '@theme'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { StatsFilterInterface } from '@screens'
import { useStores } from '@models'
import { FilterContextMenu } from '../filter-context-menu'

interface StatsFiltersProps {
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  onPressShotsLogo: FunctionType
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

export const StatsFilters = memo((props: StatsFiltersProps) => {

  const { getGameStats, gameStatsFilters, onPressShotsLogo, selectedFilter, setSelectedFilter } = props

  const store = useStores()
  const { myCareerConfig } = store.AppStaticConfigStore
  const { shotsLogoUri = '', shotsLogoAspectRatio = 0 } = myCareerConfig

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => {
    const data: Array<ContextMenuAction> = []
    gameStatsFilters?.forEach(filter => {
      if (filter.title) {
        data.push({ title: filter.title, selected: selectedFilter.key === filter.key })
      }
    })
    return data
  }, [gameStatsFilters, selectedFilter])

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (nativeEvent?.index === 0 || nativeEvent?.index) {
      const userSelection = gameStatsFilters[nativeEvent.index]
      if (userSelection?.value || userSelection?.value === 0) {
        setSelectedFilter(userSelection)
        getGameStats(userSelection.value)
      }
    }
  }).current

  return (
    <View style={styles.Container}>
      <FilterContextMenu onContextMenuPress={onContextMenuPress} ContextMenuActionsFilters={ContextMenuActionsFilters} selectedTitle={selectedFilter.title} width={100} />
      {(shotsLogoUri && Number(shotsLogoAspectRatio))
        ? <CustomTouchableOpacity onPress={onPressShotsLogo}>
            <CustomImage source={{ uri: shotsLogoUri }} style={[styles.ShotsLogo, { width: SHOTS_LOGO_HEIGHT * Number(shotsLogoAspectRatio) }]}/>
          </CustomTouchableOpacity>
        : null
      }
    </View>
  )
})
