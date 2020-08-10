import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
// import { Animated, Text, View } from 'react-native'
// import styles, { } from '../screens/tests-screen/tests-screen.styles'
// import device from '../../../app/utils/device'
import { TableModals } from './table-modals'

declare const module

storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Table Modals', () => (
    <Story>
      <UseCase text="Modals">
        <TableModals visible={true} toggleModal={() => console.log("click to close")}/>
      </UseCase>
    </Story>
  ))
