import React from 'react'

import { CylindricalProgressBar } from '@components'

import { Story, UseCase } from '../../views'

export const CylindricalProgressBarStory = () => {
  return (
    <Story>
      <UseCase text="Cylindrical Vertical Progress Bar">
        <CylindricalProgressBar progress={65} orientation = {false} showPercentage={true}/>
      </UseCase>
      <UseCase text="Cylindrical Horizontal Progress Bar">
        <CylindricalProgressBar progress={65} orientation = {true} showPercentage={true}/>
      </UseCase>
    </Story>
  )
}
