import * as React from 'react'
import {storiesOf} from '@storybook/react-native'
import {Story, UseCase} from '../../storybook/views'
import {LottieView} from '../components'
import {StyleSheet, ViewStyle} from "react-native";
import Lottie from './assets/lottie.json'

const styles = StyleSheet.create({
  Lottie: {
    width: 130,
    height: 130,
  } as ViewStyle,
})

declare const module

storiesOf('Test lottie-view stub component', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Style Presets', () => (
    <Story>
      <UseCase text="Should support LottieView and show stub icon">
        <LottieView style={styles.Lottie} source={Lottie} autoPlay loop/>
      </UseCase>
    </Story>
  ))
