import { Lotties } from '@assets'
import { CustomLottieView } from '@components'
import { useStores } from '@models'
import React, { memo, useEffect, useRef } from 'react'
import { TimelineConstants } from '../../block-splash-the-pot'

import { styles } from './splash-the-pot-animation-tease.styles'

interface SplashThePotAnimationTeaseProps {
  onTeaseAnimationStarted: () => void
  onTeaseAnimationFinished: () => void
}

const SplashThePotAnimationTeaseComponent = (props: SplashThePotAnimationTeaseProps) => {
  const { onTeaseAnimationStarted, onTeaseAnimationFinished } = props
  const store = useStores()
  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

  const timeoutRef = useRef<any>(undefined)

  const onAnimationLoaded = useRef(() => {
    onTeaseAnimationStarted()
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      onTeaseAnimationFinished()
    }, TimelineConstants.TeaseSplash)
  }).current

  useEffect(() => () => {
    clearTimeout(timeoutRef.current)
  }, [])

  const SplashTease = isSplashV2Enabled ? Lotties.SplashPotTeaseV2 : Lotties.SplashPotTease
  return (
    <CustomLottieView
      style={styles.TeaseLottie}
      source={SplashTease}
      onAnimationLoaded={onAnimationLoaded}
      autoPlay={true}
      loop={true}
      speed={1}
      resizeMode={'contain'}
    />
  )
}

export const SplashThePotAnimationTease = memo(SplashThePotAnimationTeaseComponent)
