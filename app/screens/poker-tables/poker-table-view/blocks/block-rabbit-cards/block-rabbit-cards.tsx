import React, { Ref, forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { cards } from '../block-open-cards/block-card.assets'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { normalizeCard } from '../../import/use-game-events'
import { styles } from './block-rabbit-cards.styles'
import { images } from '@utils'
import { CustomLottieView, CustomText, CustomTouchableOpacity } from '@components'
import LottieTapToReveal from './assets/tap-to-reveal.json'
import { useStores } from '@models'

const size = BlockCardSize.Larger
const cardSizeStyle = {
  width: cardStyles[size].width,
  height: cardStyles[size].height,
  borderRadius: cardStyles[size].borderRadius,
}

function RabbitCard({ isCardHidden, card = 'RB', deck = 'classic', translateX, finished, updateFinished }): JSX.Element {

  const scale = useSharedValue(1)
  const upperCardTranslateX = useSharedValue(0)
  const lowerCardTranslateX = useSharedValue(0)
  const rCardTranslateX = useSharedValue(0)

  const rabbitStyle = {
    height: cardSizeStyle.height * 0.8,
    width: cardSizeStyle.width * 0.8,
  }

  const rabbitAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    }
  })

  const upperCardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: '55deg' }, { translateX: upperCardTranslateX.value }],
    }
  })

  const lowerCardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: '55deg' }, { translateX: lowerCardTranslateX.value }],
    }
  })

  const rabbitCardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: rCardTranslateX.value }],
    }
  })

  useEffect(() => {
    const showCardBack = isCardHidden || !finished

    if (showCardBack) scale.value = withRepeat(withTiming(0.95, { duration: 250 }), -1, true)
    else {
      scale.value = withDelay(500, withTiming(0, { duration: 750 }))
      upperCardTranslateX.value = withDelay(500, withTiming(-cardSizeStyle.width * 2, { duration: 1000 }))
      lowerCardTranslateX.value = withDelay(500, withTiming(cardSizeStyle.width * 2, { duration: 1000 }))
    }
  }, [isCardHidden, finished])

  useEffect(() => {
    rCardTranslateX.value = withTiming(translateX, { duration: 500 }, (isFinished) => isFinished && runOnJS(updateFinished)())
  }, [translateX])

  const cardImageSource = cards[deck][card]
  return (
    <Animated.View style={[styles.CardContainer, rabbitCardAnimatedStyle, cardSizeStyle]}>
      <Animated.Image source={cardImageSource} style={styles.Card} />
      <Animated.View style={[styles.CardBack, upperCardAnimatedStyle]} />
      <Animated.View style={[styles.CardBack, lowerCardAnimatedStyle]} />
      <Animated.Image source={images['image_rabbit']} style={[styles.Rabbit, rabbitStyle, rabbitAnimatedStyle]} />
    </Animated.View>
  )
}

export interface BlockRabbitCardsRef {
  initCards: (theme: any) => void
  runCards: (params: any) => void
  clearCards: () => void
}

export interface BlockRabbitCardsProps {
  ref: Ref<BlockRabbitCardsRef>
  table: PokerTableView
}

const MAX_RABBIT_TAP = 3

export const BlockRabbitCards: React.FunctionComponent<BlockRabbitCardsProps> = forwardRef(
  (props: BlockRabbitCardsProps, ref: Ref<BlockRabbitCardsRef>) => {
    const { table } = props

    const store = useStores()

    const opacity = useSharedValue(1)
    const [cards, setCards] = useState([])
    const [deck, setDeck] = useState('classic')
    const [finished, setFinished] = useState(false)
    const [finishedCount, updateFinishedCount] = useState(0)
    const [showTapEmoji, setShowTapEmoji] = useState(false)

    const handleRunRabbit = (isHidden) => {
      if (!isHidden) return
      table?.c?.rabbitRunCardsRequest()
    }

    useImperativeHandle(ref, () => ({
      initCards: (theme: any) => {
        if (store.PokerTables.rabbitTapEmoji < MAX_RABBIT_TAP) {
          setShowTapEmoji(true)
          store.PokerTables.setRabbitTapEmojiFrequency()
        } else setShowTapEmoji(false)

        setDeck(theme.frontCardType)
        setCards(['RB'])
        opacity.value = 1
      },

      runCards: (params) => {
        setCards(params?.openCards.map(normalizeCard))
      },

      clearCards: () => {
        opacity.value = 0
        setCards([])
      },
    }))

    const updateFinished = () => {
      updateFinishedCount((prevCount) => prevCount + 1)
    }

    useEffect(() => {
      if (finishedCount === cards.length) setFinished(true)
    }, [finishedCount])

    const initialLeft = 1.65 * cardSizeStyle.width
    const rabbitCardsLeft = initialLeft + cardSizeStyle.width * table?.c?.gameState?.openCards?.length

    const containerAnimatedStyle = useAnimatedStyle(() => {
      return {
        opacity: opacity.value,
      }
    })

    return (
      <Animated.View style={[styles.Container, containerAnimatedStyle, { left: rabbitCardsLeft }]}>
        {cards.map((card, index) => {
          const isCardHidden = card === 'RB'

          return (
            <CustomTouchableOpacity key={index} disabled={!isCardHidden} onPressIn={handleRunRabbit} activeOpacity={1}>
              <RabbitCard
                isCardHidden={isCardHidden}
                card={card}
                deck={deck}
                translateX={cardSizeStyle.width * index * 1.02}
                finished={finished}
                updateFinished={updateFinished}
              />
              {isCardHidden && showTapEmoji && <View style={styles.LottieContainer}>
                <CustomLottieView style={styles.TapLottie} source={LottieTapToReveal} autoPlay={true} loop={true} />
                <CustomText style={styles.TapText}>Tap to reveal card</CustomText>
              </View>}
            </CustomTouchableOpacity>
          )
        })}
      </Animated.View>
    )
  },
)
