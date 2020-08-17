import React from 'react'
import { storiesOf } from '@storybook/react-native'
import { ServicesScreen } from './services-screen'
import config from '@config'

declare const module

if (!config.IS_DEV) {
  storiesOf('Poker Story', module)
    .add('Services', () => (<ServicesScreen/>))
}
