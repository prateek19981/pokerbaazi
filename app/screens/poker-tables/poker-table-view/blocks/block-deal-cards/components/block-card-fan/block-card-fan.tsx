import React, { ForwardedRef, forwardRef, useImperativeHandle, useState } from 'react'
import { CustomImage } from '@components'
import { styles } from './block-card-fan.styles'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { BlockCardsFanProps, BlockCardsFanRef } from './block-card-fan.props'
import { CardFanType, getPokerDeckCardFanImage } from '@assets'

export const BlockCardsFan = forwardRef((props: BlockCardsFanProps, ref :ForwardedRef<BlockCardsFanRef>) => {

  const { numberOfCards, fanCardOpen, seatId } = props

  const [source, setSource] = useState(getPokerDeckCardFanImage('classic', numberOfCards as CardFanType))

  const cardStyle = useAnimatedStyle(() => {
    return {
      opacity: fanCardOpen.value,
      transform: [
        { scale: fanCardOpen.value },
      ]
    }
  })

  useImperativeHandle(ref, () => ({
    setDeck: (backDeckType) => setSource(getPokerDeckCardFanImage(backDeckType, numberOfCards as CardFanType))
  }))

  return (
    <Animated.View testID={`game-table-block-deal-cards-fan-${seatId}`} style={[styles.CardFan, cardStyle]} pointerEvents={'none'}>
      <CustomImage style={styles.CardFan} resizeMode={'contain'} source={source} />
    </Animated.View>
  )
})
