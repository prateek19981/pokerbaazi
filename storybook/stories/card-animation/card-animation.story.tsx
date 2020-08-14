import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { View } from 'react-native'
import { colors } from '@app/theme'

declare const module

storiesOf('Poker Story', module).add('Card Animation', () => (
  <Story>
    <UseCase text="Card Animation">
      <View style={{ backgroundColor: colors.palette.grey, alignItems: 'center' }}>
      </View>
    </UseCase>
  </Story>
))
