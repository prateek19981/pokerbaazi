import { getImage, Lotties } from '@assets'
import { CustomImage, CustomLottieView, CustomLottieViewRef } from '@components'
import React, { useRef, useState } from 'react'
import { styles } from './seat-crown.styles'

export const SeatCrown: React.FC<{ animate: boolean; isShowAnimation: boolean; onHideCrown: () => void }> = ({ animate, isShowAnimation, onHideCrown }) => {
  const lottieRef = useRef<CustomLottieViewRef>(null)
  const [showImage, setShowImage] = useState(!animate)

  const onAnimationFinish = (): void => {
    setShowImage(true)

    if (!isShowAnimation) {
      onHideCrown()
    }
  }

  return (
    <>
      {!showImage || !isShowAnimation
        ? (
          <CustomLottieView
            ref={lottieRef}
            autoPlay
            style={styles.Lottie}
            source={isShowAnimation ? Lotties.CrownShowNPC : Lotties.CrownHideNPC}
            loop={false}
            onAnimationFinish={onAnimationFinish}
          />
        )
        : (
          <CustomImage resizeMode="contain" style={styles.CrownImage} source={getImage('npc_ring')} />
        )}
    </>
  )
}
