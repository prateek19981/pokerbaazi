import * as React from 'react'
import { StyleSheet, ViewStyle } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../../storybook/views'
import { LottieView } from '../../../app/components'

import WheelLottie from './assets/lottie.json'

declare const module

const styles = StyleSheet.create({
  LottieStyle: {
    width: 200,
    height: 200,
    alignSelf: 'center',
  } as ViewStyle,
})

storiesOf('Poker Story', module)
  .add('Lottie Animation', () => (
    <Story>
      <UseCase text="Display Lottie or Stub">
        <LottieView
          style={styles.LottieStyle}
          source={WheelLottie}
          autoPlay
          loop
        />
      </UseCase>
    </Story>
  ))
