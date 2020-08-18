import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { JoinTable } from './components/join-table'

declare const module

storiesOf('Poker Story', module).add('Table Modals', () => <JoinTable />)
