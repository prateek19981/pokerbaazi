import React from 'react'
import { Story, UseCase } from '../../views'
import { storiesOf } from '@storybook/react-native'
import { CylindricalProgressBar } from '@components'

storiesOf('Cylindrical Progress Bar', module).add('Cylindrical Progress Bar', () => {

  return (
    <Story>
      <UseCase text="Cylindrical Vertical Progress Bar">
      <CylindricalProgressBar percentage={'65%'} orientation = {false} showPercentage={true}/>
      </UseCase>
      <UseCase text="Cylindrical Horizontal Progress Bar">
      <CylindricalProgressBar percentage={'65%'} orientation = {true} showPercentage={true}/>
      </UseCase>
    </Story>
  )
})
