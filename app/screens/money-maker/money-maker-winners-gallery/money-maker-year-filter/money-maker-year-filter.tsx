import { CustomFlatList, CustomTouchable, CustomText } from '@components'
import { styles } from './money-maker-year-filter.styles'
import React, { useRef } from 'react'

interface YearFilterProps {
  years: string[]
  selectedYear: string
  onSelectYear: (year: string) => void
}

export const YearFilter: React.FC<YearFilterProps> = React.memo(({ years, selectedYear, onSelectYear }) => {

  const flatListRef = useRef()

  const scrollToIndex = (index: number) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5
    })
  }

  return (
    <CustomFlatList
      ref={flatListRef}
      horizontal
      data={years}
      renderItem={({ item, index }) => (
        <CustomTouchable
          onPress={() => {
            onSelectYear(item)
            scrollToIndex(index)}}
          style={[
            styles.yearButton,
            selectedYear === item && styles.selectedYearButton
          ]}
        >
          <CustomText
            style={[
              styles.yearText,
              selectedYear === item && styles.selectedYearText
            ]}
          >
            {item === 'ALL' ? 'All Time' : item}
          </CustomText>
        </CustomTouchable>
      )}
      keyExtractor={(_, index) => index.toString()}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.yearList}
    />
  )
}
)
