import React from 'react'
import { Story, UseCase } from '../../views'
import { storiesOf } from '@storybook/react-native'
// import { ServicesScreen } from './services-screen'
declare const module

if (!__DEV__) {
  storiesOf('Poker Story', module)
    .add('Services', () => (
      <Story>
        <UseCase text="Services">
          {/* {__DEV__ ? null: <ServicesScreen/>} */}
        </UseCase>
      </Story>
    ))
}
