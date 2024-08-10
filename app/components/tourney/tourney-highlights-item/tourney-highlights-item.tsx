import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { memo } from 'react'
import { CustomImage } from '@components'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { ITourneyHighlights } from '../../../models/home-tourney'
import { styles } from './tourney-highlights-item.styles'
import { TourneyHighlightsList } from './components/tourney-highlights-list'

const TourneyHighlightItemComponent = observer(() => {
  const store = useStores()
  const specialHighlights: ITourneyHighlights = store.HomeTourneysListStore.specialHighlights

  if (!specialHighlights?.tournaments?.length) {
    return null
  }

  return (
    <Reanimated.View style={styles.HighlightsItemContainer} entering={FadeInDown}>
      {specialHighlights.headerBannerPath ? <CustomImage source={{ uri: specialHighlights.headerBannerPath }} resizeMode="contain" style={styles.HighlightsItemBanner} /> : null}
      <TourneyHighlightsList specialHighlights={specialHighlights} />
    </Reanimated.View>
  )
})

export const TourneyHighlightItem = memo(TourneyHighlightItemComponent)
