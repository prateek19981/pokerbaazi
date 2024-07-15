import React from 'react'

import { Story, UseCase } from '../../views'
import { TruecallerAuth } from '../../../app/components/truecaller-auth/truecaller-auth'

export const TruecallerAuthStory = () => {

  return (
    <Story>
      <UseCase text={'Truecaller Auth Module'}>
        <TruecallerAuth showProfile={true} />
      </UseCase>
    </Story>
  )
}
