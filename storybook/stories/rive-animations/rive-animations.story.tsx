import React, { useRef } from 'react'

import { Story, UseCase } from '../../views'

import { styles } from './rive-animations.story.styles'
import Rive, { Alignment, Fit, RiveRef } from 'rive-react-native'
import { CustomPressable, CustomText } from '@components'
import { View } from 'react-native'

export const RiveAnimationsStory = () => {

  const riveRef = useRef<RiveRef>(null)

  const onPlay = () => {
    riveRef?.current.play()
  }

  const onPause = () => {
    riveRef?.current.pause()
  }

  const onReset = () => {
    riveRef?.current.reset()
  }

  return (
    <Story>
      <UseCase text='Rive Animation From URL' style={styles.UseCaseContainer}>
        <View style={styles.RiveContainer}>
          <Rive
            ref={riveRef}
            fit={Fit.ScaleDown}
            alignment={Alignment.Center}
            style={styles.RiveUrl}
            url='https://mobile.alphabetabox.com/config/assets/animations/rive/winner-animation-v1.riv'
            // stateMachineName={'Jellyfish'}
            autoplay={false}
          />
        </View>
        <View style={styles.RiveButtonsContainer}>
          <CustomPressable style={styles.RiveButton} animated={true} onPress={onPlay}>
            <CustomText style={styles.RiveButtonText}>Play</CustomText>
          </CustomPressable>
          <CustomPressable style={styles.RiveButton} animated={true} onPress={onPause}>
            <CustomText style={styles.RiveButtonText}>Pause</CustomText>
          </CustomPressable>
          <CustomPressable style={styles.RiveButton} animated={true} onPress={onReset}>
            <CustomText style={styles.RiveButtonText}>Reset</CustomText>
          </CustomPressable>
        </View>
      </UseCase>

    </Story>
  )
}
