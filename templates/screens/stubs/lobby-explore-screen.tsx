import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'Explore'

const screenTitle = 'Lobby Explore'

const headerLinks = {
  'AddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {}

export const LobbyExploreScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
