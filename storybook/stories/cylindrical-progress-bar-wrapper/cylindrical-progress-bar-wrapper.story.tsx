import React, { JSX } from 'react'

import { UserHandStats } from '@components'

import { Story, UseCase } from '../../views'

export const CylindricalProgressBarWrapperStory = (): JSX.Element => (
  <Story>
    <UseCase text='Cylindrical Vertical Progress Bar Wrapper'>
      <UserHandStats orientation={false}/>
    </UseCase>
  </Story>
)
