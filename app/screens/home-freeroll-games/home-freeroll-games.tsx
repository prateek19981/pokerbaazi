import React, { memo } from 'react'
import { ScreenHeader } from '@components'
import { FreerollsTourneyList } from '../home-practice-games/components'
import { translate } from '@translate'

export const HomeFreerollGames = memo(() => (
  <>
    <ScreenHeader title={translate('tourney.freeroll')} />
    <FreerollsTourneyList />
  </>
))
