import React from 'react'
import { StubPage } from '../../../app/components'

const headerTitle = 'More'

const screenTitle = 'Lobby More'

const headerLinks = {
  'AddCash': 'wallet',
  'ContactUs': 'question',
}

const screenLinks = {}

export const LobbyMoreScreen: React.FunctionComponent = (props) => {
  return (
    <StubPage
      headerTitle={headerTitle}
      headerLinks={headerLinks}
      screenTitle={screenTitle}
      screenLinks={screenLinks}
    />
  )
}
