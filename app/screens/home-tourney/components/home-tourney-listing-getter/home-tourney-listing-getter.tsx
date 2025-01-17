import React, { Ref, useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { LOBBY_TYPE } from '@constants'
import { TourneyComponentRef } from '../../home-tourney.props'

import { LobbyType } from '../../use-tourney-list.ts'

import { HomeTourneyV1 } from './home-tourney-v1'
import { HomeTourneyV2 } from './home-tourney-v2'

export type HomeTourneyListingGetterProps = {
  tourneyRef: Ref<TourneyComponentRef>
  lobbyType: LOBBY_TYPE
  listType: LobbyType
  tourneyGraphQLEnabled: boolean
  setRefreshing: FunctionType
  setIsLoading: FunctionType
  setListingAPIFailed: FunctionType
}

export const HomeTourneyListingGetter = observer((props: HomeTourneyListingGetterProps) => {

  const { tourneyRef, lobbyType, listType, tourneyGraphQLEnabled, setRefreshing, setIsLoading, setListingAPIFailed } = props

  const onError = useRef((): void => {
    setListingAPIFailed(true)
  }).current

  const HomeTourneyComponent = tourneyGraphQLEnabled ? HomeTourneyV2 : HomeTourneyV1

  return (
    <HomeTourneyComponent
      ref={tourneyRef}
      listType={listType}
      setRefreshing={setRefreshing}
      setIsLoading={setIsLoading}
      lobbyType={lobbyType}
      onError={onError}
    />
  )
})
