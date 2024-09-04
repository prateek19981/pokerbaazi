import React, { JSX } from 'react'

import { Story, UseCase } from '../../views'
import { TruecallerAuth } from '../../../app/components/truecaller-auth/truecaller-auth'

export const TruecallerAuthStory = (): JSX.Element => {

  const onSubmit = (): void => {
    console.log('onSubmit')
  }
  return (
    <Story>
      <UseCase text={'Truecaller Auth Module'}>
        <TruecallerAuth showProfile={true} onSubmit={onSubmit}/>
      </UseCase>
    </Story>
  )
}
