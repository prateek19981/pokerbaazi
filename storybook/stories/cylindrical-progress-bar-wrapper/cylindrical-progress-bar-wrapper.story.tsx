import React from 'react'
import { Story, UseCase } from '../../views'
import { storiesOf } from '@storybook/react-native'
import { UserHandStats } from '@components'

storiesOf('Cylindrical Progress Bar Wrapper', module).add('Cylindrical Progress Bar Wrapper', () => {

  return (
    <Story>
      <UseCase text="Cylindrical Vertical Progress Bar Wrapper">
      <UserHandStats orientation={false}/>
      </UseCase>
    </Story>
  )
})
