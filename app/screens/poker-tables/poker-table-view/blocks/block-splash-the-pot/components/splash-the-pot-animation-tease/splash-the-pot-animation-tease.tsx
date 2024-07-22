import { Lotties } from '@assets'
import { CustomLottieView } from '@components'
import React, { memo, useEffect, useRef } from 'react'
import { TimelineConstants } from '../../block-splash-the-pot'

import { styles } from './splash-the-pot-animation-tease.styles.ts'

interface SplashThePotAnimationTeaseProps {
  onTeaseAnimationStarted: () => void
  onTeaseAnimationFinished: () => void
}

const SplashThePotAnimationTeaseComponent = (props: SplashThePotAnimationTeaseProps) => {
  const { onTeaseAnimationStarted, onTeaseAnimationFinished } = props

  const timeoutRef = useRef<any>(undefined)

  const onAnimationLoaded = useRef(() => {
    onTeaseAnimationStarted()
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      onTeaseAnimationFinished()
    }, TimelineConstants.TeaseSplash)
  }).current

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current)
    }
  }, [])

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
