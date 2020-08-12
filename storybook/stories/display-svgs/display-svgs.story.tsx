import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from './../../views'
import SvgImage from './assets/svg-image.svg'

declare const module

storiesOf('Poker Story', module)
  .add('Display SVGs', () => (
    <Story>
      <UseCase text="SVG Test">
        <SvgImage height={100}/>
      </UseCase>
    </Story>
  ))
