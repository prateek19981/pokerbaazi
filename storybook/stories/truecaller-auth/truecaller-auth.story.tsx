import React from 'react'
import { storiesOf } from '@storybook/react-native'

import { Story, UseCase } from '../../views'
import { TruecallerAuth } from '../../../app/components/truecaller-auth/truecaller-auth'

storiesOf('Truecaller Auth', module).add('Truecaller Auth', () => {

  return (
    <Story>
      <UseCase text="Truecaller Auth Module">
        <TruecallerAuth showProfile={true} />
      </UseCase>
    </Story>
  )
})
