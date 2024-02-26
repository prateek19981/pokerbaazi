import React, { useEffect, useRef, useState } from 'react'
import { styles } from './poker-tv-filter-row.styles'
import { CustomScrollView, CustomTouchableOpacity, CustomText } from '@components'
import { observer } from 'mobx-react-lite'

interface FilterRowProps {
  filterData: FilterItem[]
  selectedSubSeriesId: number
  onFilterPress : (filterItem: FilterItem) => void
}

type FilterItem = {
  sectionId: number
  id: number
  title: string
  description: string,
  filterTitle: string,
}

export const PokerTvFilterRow = observer((props: FilterRowProps) => {
  const { filterData = [], onFilterPress, selectedSubSeriesId } = props
  if (!filterData.length) {
    return <></>
  }

  const [selectedFilterLocation, setSelectedFilterLocation] = useState(0)
  const scrollViewRef = useRef(null)
  useEffect(() => {
    try {
      scrollViewRef.current.scrollTo({
        x: selectedFilterLocation,
        y: 0,
        animated: true,
      })
    } catch (error) {}
  }, [selectedFilterLocation])

  return (
    <CustomScrollView
      ref={scrollViewRef}
      style={styles.FiltersScrollContainer}
      contentContainerStyle={styles.FiltersContentContainer}
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      {filterData.map((item, index) => {
        const isSelected = String(item?.id) === String(selectedSubSeriesId)
        const onPress = () => {
          onFilterPress(item)
        }
        return (
          <CustomTouchableOpacity
            key={index}
            style={isSelected ? styles.SingleFilterSelectedContainer : styles.SingleFilterContainer}
            onPress={onPress}
            onLayout={(event) => {
              const layout = event.nativeEvent.layout
              if (isSelected && index) {
                setSelectedFilterLocation(layout.x)
              }
            }}
          >
            <CustomText style={isSelected ? styles.FilterSelected : styles.Filter}>{item?.title}</CustomText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomScrollView>
  )
})
