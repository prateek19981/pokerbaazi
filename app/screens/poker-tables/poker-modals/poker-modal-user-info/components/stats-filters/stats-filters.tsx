import React, { memo, useMemo, useRef, useState } from 'react'
import { CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { SHOTS_LOGO_HEIGHT, styles } from './stats-filters.styles'
import { View } from 'react-native'
import { colors } from '@theme'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { GameStatsFilterInterface } from '@screens'
import { useStores } from '@models'

export interface StatsFiltersProps {
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: GameStatsFilterInterface[]
  onPressShotsLogo: FunctionType
}

const DefaultFilterState = { title: '7 Days', key: '7-days', value: 7 }

export const StatsFilters = memo((props: StatsFiltersProps) => {

  const { getGameStats, gameStatsFilters, onPressShotsLogo } = props

  const store = useStores()
  const { myCareerConfig } = store.AppStaticConfigStore
  const { shotsLogoUri = '', shotsLogoAspectRatio = 0 } = myCareerConfig

  const [selectedFilter, setSelectedFilter] = useState(gameStatsFilters.length ? gameStatsFilters[0] : DefaultFilterState)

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
      <ContextMenu actions={ContextMenuActionsFilters} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent} onPress={onContextMenuPress}>
        <View style={styles.FilterContainer}>
          <CustomFastText style={styles.FilterText}>{selectedFilter.title}</CustomFastText>
          <Icon name={'header-back'} size={16} color={colors.palette.white} style={styles.ArrowStyle} />
        </View>
      </ContextMenu>
      {(shotsLogoUri && Number(shotsLogoAspectRatio))
        ? <CustomTouchableOpacity onPress={onPressShotsLogo}>
            <CustomImage source={{ uri: shotsLogoUri }} style={[styles.ShotsLogo, { width: SHOTS_LOGO_HEIGHT * Number(shotsLogoAspectRatio) }]}/>
          </CustomTouchableOpacity>
        : null
      }
    </View>
  )
})
