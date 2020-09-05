import React from 'react'
import { storiesOf } from '@storybook/react-native'
import { TableEvents } from './table-events-navigator'

declare const module

storiesOf('Poker Story', module).add('Table Events', () => <TableEvents />)
