import React, { forwardRef, JSX, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { CustomLottieView, CustomLottieViewRef, CustomView } from '@components'
import { styles } from './poker-modal-festivities.styles'
import { useStores } from '@models'

export interface PokerModalFestivitiesRef {
  show: () => void
  hide: () => void
}

export const PokerModalFestivities = forwardRef((_, ref: Ref<PokerModalFestivitiesRef>): JSX.Element | null => {

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const lottieRef = useRef<CustomLottieViewRef | null>(null)
  const store = useStores()

  const show = useCallback(() => {
    if (isVisible) return
    setIsVisible(true)
  }, [isVisible])

  const hide = useRef(() => {
    lottieRef.current = null
    setIsVisible(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  const { lottieUrl } = store.AppStaticConfigStore?.festivitiesConfig ?? {}

  return (
    <CustomView style={styles.FestivitiesContainer}>
      <CustomLottieView
        ref={lottieRef}
        source={{ uri: lottieUrl }}
        style={styles.FestivitiesLottie}
        onAnimationLoaded={() => lottieRef.current?.play()}
        onAnimationFinish={() => setIsVisible(false)}
        autoPlay={false}
        loop={false}
      />
    </CustomView>
  )
})
