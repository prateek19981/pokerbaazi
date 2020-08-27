import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { CheckSession } from './check-session-screen'

declare const module

storiesOf('Poker Story', module).add('Check Session', () => <CheckSession />)
