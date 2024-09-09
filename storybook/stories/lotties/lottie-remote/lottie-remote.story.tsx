import React, { JSX, useCallback, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomButton, CustomLottieView, CustomLottieViewRef, CustomText, CustomTextInput } from '@components'
import { colors } from '@theme'

import { Story, UseCase } from '../../../views'
import { styles } from './lottie-remote.styles'

interface arrowInputProps {
  increaseFnx: () => void
  decreaseFnx: () => void
  label: string
  value: number
}

const ArrowInput = (props: arrowInputProps): JSX.Element => {
  const { decreaseFnx, increaseFnx, label, value } = props
  return (
    <View style={styles.ArrowButtonWrapper}>
      <View>
        <CustomText>{label}</CustomText>
      </View>
      <View style={styles.ArrowButtonContainer}>
        <CustomButton
          type={'solid'}
          title={'-'}
          disabled={value <= 0}
          onPress={decreaseFnx}
          titleStyle={styles.ButtonTitle}
          style={[styles.ArrowButton, styles.ArrowButtonSmall]}
        />
        <CustomText style={styles.ElementsCountText}>{value}</CustomText>
        <CustomButton
          type={'solid'}
          onPress={increaseFnx}
          title={'+'}
          titleStyle={styles.ButtonTitle}
          style={[styles.ArrowButton, styles.ArrowButtonSmall]}
        />
      </View>
    </View>
  )
}

export const LottieRemote = (): JSX.Element => {
  const [lottieUrl, setLottieUrl] = useState<string>('')
  const [isLoop, setIsLoop] = useState<boolean>(true)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(1)

  const lottieRef = useRef<CustomLottieViewRef>(null)

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      lottieRef.current?.pause()
    } else {
      lottieRef.current?.play()
    }
    setIsPlaying(prevState => !prevState)
  }, [isPlaying])

  const toggleLoop = useRef(() => {
    setIsLoop(prevState => !prevState)
  }).current

  const increaseSpeed = useCallback(() => {
    setSpeed(Number(parseFloat((speed + 0.1).toString()).toFixed(2)))
  }, [speed])
  const decreaseSpeed = useCallback(() => {
    setSpeed(Number(parseFloat((speed - 0.1).toString()).toFixed(2)))
  }, [speed])

  return (
    <Story isScrollable={true}>
      <UseCase text="Lotties Performace">
        <View>
          <View style={styles.ButtonContainer}>
            <CustomButton
              type={'solid'}
              title={isPlaying ? 'pause' : 'play'}
              containerStyle={styles.ButtonBox}
              titleStyle={styles.ButtonTitle}
              onPress={togglePlayPause}
            />
            <CustomButton
              type={'solid'}
              title={isLoop ? 'Loop Off' : 'Loop On'}
              containerStyle={styles.ButtonBox}
              titleStyle={styles.ButtonTitle}
              onPress={toggleLoop}
            />
            <ArrowInput decreaseFnx={decreaseSpeed} increaseFnx={increaseSpeed} label={'Speed'} value={speed} />
          </View>
          <CustomTextInput
            multiline={true}
            autoFocus={true}
            onChangeText={setLottieUrl}
            style={styles.LottieUrlTextInput}
            placeholder={'Enter Lottie url here'}
            placeholderTextColor={colors.palette.blue77}
          />
          <View style={styles.LottieWrapperContainer}>
            {
              lottieUrl?.startsWith('https')
                ? <CustomLottieView source={{ uri: lottieUrl }} style={styles.LottieStyle} ref={lottieRef} speed={speed} loop={isLoop} autoPlay={true} />
                : null
            }
          </View>
        </View>
      </UseCase>
    </Story>
  )
}
