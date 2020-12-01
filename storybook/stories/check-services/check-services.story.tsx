import React from 'react'
import { storiesOf } from '@storybook/react-native'
import { CheckServices } from './check-services'
import { Device } from '@utils'
import config from '@config'

declare const module

if (Device.isBare) {
  storiesOf('Poker Story', module)
    .add('Services', () => (<CheckServices/>))
}
