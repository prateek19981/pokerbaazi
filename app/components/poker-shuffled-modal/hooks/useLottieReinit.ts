import { useStores } from '@models'
import { useEffect, useRef } from 'react'

export const useLottieReinit = (isLottieLooping: boolean) => {
  const store = useStores()
  const { isShuffleModalVisible } = store.PokerShuffledStore

  const lottieRef = useRef(null)

  useEffect(() => {
    if (isShuffleModalVisible && store.isAppMinimized) {
      lottieRef?.current?.pause()
    } else {
      lottieRef?.current?.play()
    }
  }, [store.isAppMinimized])

  return {
    lottieRef
  }
}
