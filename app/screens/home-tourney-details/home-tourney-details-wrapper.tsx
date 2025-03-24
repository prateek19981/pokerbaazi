import React, { FC } from 'react'
import { HomeTourneyDetailsV2 } from '../home-tourney-details-v2/home-tourney-details-v2'
import { HomeTourneyDetails } from './home-tourney-details'
import { HomeTourneyDetailsWrapperProps } from './home-tourney-details-wrapper.props'

export const HomeTourneyDetailsWrapper: FC<HomeTourneyDetailsWrapperProps> = (props) => {
  const { tourney } = props.route?.params || {}

  if (tourney?.isNGE) {
    return <HomeTourneyDetailsV2 {...props} />
  }

  return <HomeTourneyDetails {...props} />
}
