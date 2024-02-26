import React, { useRef } from 'react'
import { PokerTvSeriesListingNavigator } from '../../navigation/poker-tv-series-navigator'
import { styles } from './poker-tv-series-details.styles'
import { ScreenHeader } from '@components'
import { useStores } from '@models'

interface PokerTvSeriesListingProps {
    route?: {
      params: {
        tab?: string
        seriesId?: number
        seriesTitle?: string
        subSeriesId?: number
      }
    }
    params?: {
      tab?: string
    }
}

export const PokerTvSeriesDetails = (props: PokerTvSeriesListingProps) => {
  const { seriesTitle = '', seriesId, subSeriesId } = props.route.params
  const store = useStores()
  const getSeriesData = useRef(async (seriesId: number, section = '', contentType: 'videos' | 'shorts' | '' = '') => {
    await store.PokerTvStore.fetchPokerTvSeriesDetails(seriesId, section, store.AppStateStore.appLanguage, contentType)
  }).current
  return (
    <>
      <ScreenHeader
        title={seriesTitle}
        containerStyle={styles.HeaderContainerStyle}
        isModal={false}
        />
      <PokerTvSeriesListingNavigator getSeriesData={getSeriesData} seriesId={seriesId} subSeriesId={subSeriesId} {...props} />
    </>
  )
}
