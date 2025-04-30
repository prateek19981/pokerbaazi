import React, { useEffect } from 'react'
import { getImage } from '@assets'
import { CustomView, CustomImage, CustomFastText, CustomText } from '@components'
import { styles } from './no-results-found.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const NoResultsFound: React.FC<{ query: string }> = ({ query }) => {
  const store = useStores()
  useEffect(() => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_NO_RESULT_FOUND, store?.AuthStore, {
      query,
      source: store.PokerTvStore.selectedTab
    })
  }, [])
  return (
    <CustomView style={styles.NoResultContainer}>
      <CustomView style={styles.NoResultImageContainer}>
        <CustomImage source={getImage('modal_error_try_again')} style={styles.NoResultImage} />
      </CustomView>
      <CustomView style={styles.NoResultTextContainer}>
        <CustomFastText style={styles.NoResultText}>No results found for </CustomFastText>
        <CustomText numberOfLines={1} style={styles.NoResultHighlightedText}>{`"${query}"`}</CustomText>
      </CustomView>
    </CustomView>
  )
}
