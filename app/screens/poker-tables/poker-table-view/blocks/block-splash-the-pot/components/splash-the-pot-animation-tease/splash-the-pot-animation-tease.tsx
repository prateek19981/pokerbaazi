import { Lotties } from '@assets'
import { CustomLottieView } from '@components'
import React, { memo, useRef } from 'react'
import { TimelineConstants } from '../../block-splash-the-pot'

import { styles } from './splash-the-pot-animation-tease.styles.ts'

interface SplashThePotAnimationTeaseProps {
  onTeaseAnimationStarted: () => void
  onTeaseAnimationFinished: () => void
}

const SplashThePotAnimationTeaseComponent = (props: SplashThePotAnimationTeaseProps) => {
  const { onTeaseAnimationStarted, onTeaseAnimationFinished } = props

  const onAnimationLoaded = useRef(() => {
    onTeaseAnimationStarted()
    setTimeout(() => {
      onTeaseAnimationFinished()
    }, TimelineConstants.TeaseSplash)
  }).current

  return (
    <CustomLottieView
      style={styles.TeaseLottie}
      source={Lotties.SplashPotTease}
      onAnimationLoaded={onAnimationLoaded}
      autoPlay={true}
      loop={true}
      speed={1}
      resizeMode={'contain'}
    />
  )
}

export const SplashThePotAnimationTease = memo(SplashThePotAnimationTeaseComponent)
