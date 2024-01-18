import React, { forwardRef, memo, useRef } from 'react'

import { Story, UseCase } from '../../../views'
import { styles } from './lottie-json.styles'
import { View } from 'react-native'
import { Lotties } from '@assets'
import { CustomLottieView, CustomLottieViewRef, CustomTouchableOpacity } from '@components'

interface LottieProps {
  lottieKey: any
}

const Lottie = memo((props: LottieProps) => {

  const { lottieKey } = props

  const lottieRef = useRef<CustomLottieViewRef>(null)

  const onLottiePress = () => {
    lottieRef.current.play()
  }

  return (
    <CustomTouchableOpacity style={styles.LottieContainer} onPress={onLottiePress}>
      <CustomLottieView
        source={Lotties[lottieKey]}
        style={styles.LottieStyle}
        ref={lottieRef}
        loop={false}
      />
    </CustomTouchableOpacity>
  )
})

export const LottieJsonStory = () => {

  return (
    <Story>
      <UseCase text='JSON Lotties'>
        <View style={styles.Container}>
          {Object.keys(Lotties).map(key => <Lottie lottieKey={key} key={key} />)}
        </View>
      </UseCase>
    </Story>
  )
}
