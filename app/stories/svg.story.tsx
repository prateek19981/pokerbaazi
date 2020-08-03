import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import Google from '../screens/login-username/assets/google-logo.svg'

declare const module

storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('SVG Story', () => (
    <Story>
      <UseCase text="SVG Test">
        <Google />
      </UseCase>
    </Story>
  ))
