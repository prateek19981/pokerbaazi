import { memo } from 'react'
import { CustomImage, CustomView } from '@components'
import { ITourneyHighlights } from '../../../models/home-tourney'
import { styles } from './tourney-highlights-item.styles'
import { TourneyHighlightsList } from './components/tourney-highlights-list'

export interface ITourneyHighlightItemProps {
  tourney: ITourneyHighlights
}

const TourneyHighlightItemComponent = (props:ITourneyHighlightItemProps) => {
  const { tourney } = props

  if (!tourney.tournaments?.length) {
    return null
  }

  return (
    <CustomView style={styles.HighlightsItemContainer}>
      <CustomImage source={{ uri: tourney.headerBannerPath }} resizeMode='contain' style={styles.HighlightsItemBanner} />
      <TourneyHighlightsList tourney={tourney} />
    </CustomView>
  )
}

export const TourneyHighlightItem = memo(TourneyHighlightItemComponent)
