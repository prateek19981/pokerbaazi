import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { LottieView } from '../components'

declare const module

storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Lottie Story', () => (
    <Story>
      <UseCase text="Lottie Test">
        {/* <LottieView */}
        {/*  style={{ */}
        {/*    width: 130, */}
        {/*    height: 130, */}
        {/*  }} */}
        {/*  source={SpinningWheel} */}
        {/*  autoPlay */}
        {/*  loop */}
        {/* /> */}
      </UseCase>
    </Story>
  ))
