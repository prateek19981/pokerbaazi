import React, { memo } from 'react'
import { ScreenHeader } from '@components'
import { FreerollsTourneyList } from '../home-practice-games/components'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'

export const HomeFreerollGames = memo(() => {
  const navigation = useNavigation()
  return (
    <>
      <ScreenHeader title={translate(`tourney.freeroll`)} />
      <FreerollsTourneyList navigation={navigation} />
    </>
  )
})
