import React from 'react'
import { Story, UseCase } from '../../views'
import { storiesOf } from '@storybook/react-native'
import { ServicesScreen } from './services-screen'
import env from '@config/env'

declare const module

if (!env.IS_DEV) {
  storiesOf('Poker Story', module)
    .add('Services', () => (
      <Story>
        <UseCase text="Services">
          <ServicesScreen/>
        </UseCase>
      </Story>
    ))
}
