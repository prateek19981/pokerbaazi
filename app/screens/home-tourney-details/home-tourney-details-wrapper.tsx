import { Device } from '@baazi-games/rn-utils-device'
import { useStores } from '@models'
import React, { FC } from 'react'
import { HomeTourneyDetailsV2 } from '../home-tourney-details-v2/home-tourney-details-v2'
import { HomeTourneyDetailsV3 } from '../home-tourney-details-v3/home-tourney-details-v3'
import { HomeTourneyDetails } from './home-tourney-details'
import { HomeTourneyDetailsWrapperProps } from './home-tourney-details-wrapper.props'

export const HomeTourneyDetailsWrapper: FC<HomeTourneyDetailsWrapperProps> = (props) => {
  const { tourney } = props.route?.params || {}
  const store = useStores()

  const { newTourneyDetailsDesign = false } = store.AppStaticConfigStore?.tournamentConfig || {}

  if (tourney?.isNGE) {
    const isNew = Device.isRelease
      ? newTourneyDetailsDesign
      : newTourneyDetailsDesign || store.AppStateStore.debugNewTourneyDetailsDesign
    if (isNew) {
      return <HomeTourneyDetailsV3 {...props} />
    }
    return <HomeTourneyDetailsV2 {...props} />
  }

  return <HomeTourneyDetails {...props} />
}
