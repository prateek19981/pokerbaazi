import React from 'react'
import { storiesOf } from '@storybook/react-native'
import { CheckServices } from './check-services'

declare const module

storiesOf('Poker Story', module)
  .add('Services', () => (<CheckServices/>))
