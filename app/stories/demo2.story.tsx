import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { Image } from 'react-native'
import { StoryHeader } from './StoryHeader'

declare const module

storiesOf('Demo Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Demo Story 2', ({ navigation }) => (
    <Story>
      <StoryHeader navigation={navigation} title={'Demo Story'}/>
      <UseCase text="Should display a <Text> component">
        <Image source={require('../screens/intro-screen/assets/tourneyDetails.png')}/>
      </UseCase>
    </Story>
  ))
