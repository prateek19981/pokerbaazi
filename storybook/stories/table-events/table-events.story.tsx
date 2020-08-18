import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { TableEvents } from './component/table-events-navigator'

declare const module

storiesOf('Poker Story', module).add('Table Events', () => <TableEvents />)
