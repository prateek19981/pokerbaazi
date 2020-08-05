import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Rewards'

const screenTitle = 'Lobby Rewards'

const headerLinks = {
  'AddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {}

export const LobbyRewardsScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
