import React, { memo } from 'react'
import { CustomView } from '@components'
import { styles } from './poker-tv-series-group-list-filter.styles'
import { PokerTvFilterRow } from '../../../poker-tv-series-details/components'

interface ListFilterProps {
  onFilterPress: (item) => void
  selectedSubSeries: { id: number; description: string }
  data: {
    sectionId: number
    id: number
    title: string
    description: string
    filterTitle: string
  }[]
}
export const ListFilterComponent: React.FC<ListFilterProps> = memo(({ selectedSubSeries, data, onFilterPress }) => (
  <CustomView style={styles.DescriptionContainer}>
    <PokerTvFilterRow selectedSubSeriesId={selectedSubSeries?.id} filterData={data} onFilterPress={onFilterPress} />
  </CustomView>
))
