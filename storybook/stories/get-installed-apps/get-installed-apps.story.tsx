import React from 'react'
import { storiesOf } from '@storybook/react-native'
import { GetInstalledApps } from './get-installed-apps'

declare const module

storiesOf('Poker Story', module)
  .add('Installed Apps', () => (<GetInstalledApps/>))
