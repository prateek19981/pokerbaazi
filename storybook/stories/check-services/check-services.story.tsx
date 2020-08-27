import React from 'react'
import { storiesOf } from '@storybook/react-native'
import { CheckServices } from './check-services'
import config from '@config'

declare const module

if (!config.IS_DEV) {
  storiesOf('Poker Story', module)
    .add('Services', () => (<CheckServices/>))
}
