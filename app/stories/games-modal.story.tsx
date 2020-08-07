import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { Animated, Text, View } from 'react-native'
// import styles, { } from '../screens/tests-screen/tests-screen.styles'
import device from '../utils/device'
import { AllGameModals } from '../../templates/components/all-game-modals/all-game-modals'

declare const module


storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Modal Story', () => (
    <Story>
      <UseCase text="Modals">
        <AllGameModals visible={true} toggleModal={() => console.log("click to close")}/>
      </UseCase>
    </Story>
  ))
