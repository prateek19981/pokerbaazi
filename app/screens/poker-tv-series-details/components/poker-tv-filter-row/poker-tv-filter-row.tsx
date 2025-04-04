import React, { useEffect, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { styles } from './poker-tv-filter-row.styles'
import { CustomScrollView, CustomTouchableOpacity, CustomText } from '@components'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

interface FilterRowProps {
  filterData: FilterItem[]
  selectedSubSeriesId: number
  onFilterPress: (filterItem: FilterItem) => void
}

type FilterItem = {
  sectionId: number
  id: number
  title: string
  description: string
  filterTitle: string
}

export const PokerTvFilterRow = React.memo((props: FilterRowProps) => {
  const store = useStores()
  const scrollViewRef = useRef<null | ScrollView>(null)
  const selectedItemRef = useRef<View>(null)
  const { filterData = [], onFilterPress, selectedSubSeriesId } = props

  useEffect(() => {
    if (selectedItemRef.current && scrollViewRef.current?.scrollTo) {
      setTimeout(() => {
        selectedItemRef.current?.measureLayout(
          scrollViewRef.current?.getInnerViewNode?.() ?? scrollViewRef.current,
          (x) => {
            scrollViewRef.current?.scrollTo({ x: x - 16, animated: true })
          },
          () => {
            Logger.log('[poker tv], error in autoscrolling.')
          }
        )
      }, 50) // small delay ensures layout is ready
    }
  }, [selectedSubSeriesId])

  if (!filterData.length) return null

  return (
    <CustomScrollView
      contentContainerStyle={styles.FiltersContentContainer}
      horizontal
      ref={scrollViewRef}
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      {filterData.map((item) => {
        const isSelected = String(item?.id) === String(selectedSubSeriesId)
        const onPress = () => {
          trackEventCleverTap(TRACK_EVENTS.SERIES_FILTER_APPLIED, store.AuthStore, {
            sub_series_name: item?.title,
            id: item?.id
          })
          onFilterPress(item)
        }
        return (
          <CustomTouchableOpacity
            key={item?.title}
            ref={isSelected ? selectedItemRef : undefined}
            style={isSelected ? styles.SingleFilterSelectedContainer : styles.SingleFilterContainer}
            onPress={onPress}
          >
            <CustomText style={isSelected ? styles.FilterSelected : styles.Filter}>{item?.title}</CustomText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomScrollView>
  )
})