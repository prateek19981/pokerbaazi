import React from 'react'
import { Story, UseCase } from '../../views'
import { storiesOf } from '@storybook/react-native'
import { UserHandStats } from '../../../app/screens/drawer-my-career/components/user-hand-stats/user-hand-stats'
import { LinearProgress } from '@components'
import { colors } from '@theme'

storiesOf('Cylindrical Progress Bar Wrapper', module).add('Cylindrical Progress Bar Wrapper', () => {

  return (
    <Story>
      <UseCase text="Cylindrical Vertical Progress Bar Wrapper">
      <UserHandStats orientation={false}/>
      </UseCase>
    </Story>
  )
})
