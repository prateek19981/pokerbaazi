import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Switch } from '@components'

declare const module

storiesOf('Poker Story', module).add('Switch', () => {
  return (
    <Story>
      <UseCase style={{
        paddingHorizontal: 0,
        alignItems: 'center',
      }}>
        <Switch/>
      </UseCase>
    </Story>
  )
})
