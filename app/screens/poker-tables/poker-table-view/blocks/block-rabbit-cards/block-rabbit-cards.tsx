import React, { Ref, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { cards } from '../block-open-cards/block-card.assets'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { normalizeCard } from '../../import/use-game-events'
import { styles } from './block-rabbit-cards.styles'
import { TRACK_EVENTS, images, trackCustomEventFirebase, AppHaptics } from '@utils'
import { CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import LottieTapToReveal from './assets/tap-to-reveal.json'
import { useStores } from '@models'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { getGameListType } from '../../../../../utils/game'

const size = BlockCardSize.Larger
const cardSizeStyle = {
  width: cardStyles[size].width,
  height: cardStyles[size].height,
  borderRadius: cardStyles[size].borderRadius,
}

const initialLeft = 1.65 * cardSizeStyle.width

const rabbitStyle = {
  height: cardSizeStyle.height * 0.8,
  width: cardSizeStyle.width * 0.8,
}

interface RabbitCardRef {
  spreadRabbit: () => void
}

interface RabbitCardProps {
  ref: Ref<RabbitCardRef>
  card: string
  deck: string
  translateX: number
  updateFinished: () => void
  duration: DURATION_TYPE
  scale: Animated.SharedValue<number>
  cardTranslateX: Animated.SharedValue<number>
}

const RabbitCard: React.FunctionComponent<RabbitCardProps> = forwardRef(
  (props: RabbitCardProps, ref: Ref<RabbitCardRef>) => {

    const { card = 'RB', deck = 'classic', translateX, updateFinished, duration, scale, cardTranslateX } = props
    const rCardTranslateX = useSharedValue(0, true)

    const rabbitAnimatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ scale: scale.value }],
      }
    }, [])

    const upperCardAnimatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ rotate: '55deg' }, { translateX: -cardTranslateX.value }],
      }
    }, [])

    const lowerCardAnimatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ rotate: '55deg' }, { translateX: cardTranslateX.value }],
      }
    }, [])

    const rabbitCardAnimatedStyle = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: rCardTranslateX.value }],
      }
    }, [])

    useImperativeHandle(ref, () => ({
      spreadRabbit: () => {
        rCardTranslateX.value = withTiming(translateX, { duration: duration.RABBIT_SPREAD }, (isFinished) => isFinished && runOnJS(updateFinished)())
      }
    }))

    const cardImageSource = cards[deck][card]
    return (
      <Animated.View style={[styles.CardContainer, rabbitCardAnimatedStyle, cardSizeStyle]}>
        <CustomImage source={cardImageSource} style={styles.Card} resizeMode={'contain'} />
        <Animated.View style={[styles.CardBack, upperCardAnimatedStyle]} />
        <Animated.View style={[styles.CardBack, lowerCardAnimatedStyle]} />
        <ReanimatedCustomImage source={images['image_rabbit']} style={[styles.Rabbit, rabbitStyle, rabbitAnimatedStyle]} resizeMode={'contain'} />
      </Animated.View>
    )
  }
)

export interface BlockRabbitCardsRef {
  runCards: () => void
  initCards: (theme: any, params: any, betRoundName: string) => void
  reset: () => void
}

export interface BlockRabbitCardsProps {
  ref: Ref<BlockRabbitCardsRef>
  table: PokerTableView
  duration: DURATION_TYPE
}

export const BlockRabbitCards: React.FunctionComponent<BlockRabbitCardsProps> = forwardRef(
  (props: BlockRabbitCardsProps, ref: Ref<BlockRabbitCardsRef>) => {
    const { table, duration } = props

    const store = useStores()

    const opacity = useSharedValue(0, true)
    const lottieOpacity = useSharedValue(0, true)
    const scale = useSharedValue(1, true)
    const cardTranslateX = useSharedValue(cardSizeStyle.width * 0.9, true)

    const [cards, setCards] = useState<any>([])
    const betRoundNameRef = useRef('')
    const finished = useRef<boolean>(false)
    const finishedCount = useRef<number>(0)
    const isCardHidden = useRef<boolean>(true)
    const deck = useRef<string>('classic')
    const showTapEmoji = useRef<boolean>(false)
    const rabbitCardRefs = useRef<any[]>([])
    const hideRabbitTimeout = useRef<any>(null)

    const animateRabbit = () => {
      const showCardBack = isCardHidden.current || !finished.current

      if (showCardBack) scale.value = withRepeat(withTiming(0.85, { duration: duration.RABBIT_BLINK }), -1, true)
      else {
        scale.value = withDelay(duration.RABBIT_CLICK_DELAY, withTiming(0, { duration: duration.RABBIT_ICON_HIDE }))
        cardTranslateX.value = withDelay(duration.RABBIT_CLICK_DELAY, withTiming(cardSizeStyle.width * 2, { duration: duration.RABBIT_REVEAL }))
      }
    }

    const spreadRabbitCards = () => {
      rabbitCardRefs.current.forEach(cardRef => {
        cardRef?.spreadRabbit()
      })
    }

    const runCards = (eventName = TRACK_EVENTS.RABBIT_CARD_CLICKED) => {
      if (!isCardHidden.current) return

      clearTimeout(hideRabbitTimeout.current)
      store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
      scale.value = withTiming(0.5, { duration: duration.RABBIT_CLICK })
      isCardHidden.current = false
      lottieOpacity.value = 0
      if (showTapEmoji.current) store.PokerTables.hideRabbitTapEmoji()
      spreadRabbitCards()
      table?.c?.rabbitRunCardsRequest()

      const gameState = table?.c?.gameState
      trackCustomEventFirebase(eventName, store.AuthStore, {
        big_blind: gameState.gameBigBlind,
        list_type: getGameListType(gameState),
        game_type: gameState.gameType,
        table_id: table.roomId,
        hand_id: gameState.gameHandId,
        tournament_name: gameState.tourneyId,
        tournament_table_id: gameState.isTourney ? table.roomId : null,
        bet_round: betRoundNameRef.current,
      })
    }

    const reset = () => {
      clearTimeout(hideRabbitTimeout.current)
      opacity.value = 0
      setCards([])
      betRoundNameRef.current = ''
    }

    useImperativeHandle(ref, () => ({
      runCards,
      initCards: (theme: any, params: any, betRoundName: string) => {
        if (store.PokerTables.rabbitTapEmoji) {
          showTapEmoji.current = true
          lottieOpacity.value = withTiming(1)
        } else {
          showTapEmoji.current = false
          lottieOpacity.value = 0
        }

        cardTranslateX.value = cardSizeStyle.width * 0.9
        scale.value = 1
        finished.current = false
        finishedCount.current = 0
        isCardHidden.current = true
        deck.current = theme.frontCardType
        setCards(params?.openCards.map(normalizeCard))
        betRoundNameRef.current = betRoundName
        opacity.value = 1
        animateRabbit()
        clearTimeout(hideRabbitTimeout.current)
        hideRabbitTimeout.current = setTimeout(() => {
          reset()
        }, duration.RABBIT_IDLE_TIMEOUT)
      },

      reset,
    }))

    const updateFinished = () => {
      finishedCount.current += 1
      if (cards.length > 0 && finishedCount.current === cards.length) {
        finished.current = true
        animateRabbit()
      }
    }

    const rabbitCardsLeft = initialLeft + cardSizeStyle.width * (table?.c?.gameState?.openCards?.length || 0)

    const containerAnimatedStyle = useAnimatedStyle(() => {
      return {
        opacity: opacity.value,
      }
    }, [])

    const lottieAnimatedStyle = useAnimatedStyle(() => {
      return {
        opacity: lottieOpacity.value,
      }
    }, [])

    const onRabbitCardPress = useRef(() => {
      runCards()
    }).current

    return (
      <Animated.View style={[styles.Container, containerAnimatedStyle, { left: rabbitCardsLeft }]}>
        {cards.map((card: string, index: number) => (
          <CustomTouchableOpacity activeOpacity={1} onPress={onRabbitCardPress} key={index}>
            <RabbitCard
              ref={ref => { rabbitCardRefs.current[index] = ref }}
              card={card}
              deck={deck.current}
              translateX={cardSizeStyle.width * index * 1.02}
              updateFinished={updateFinished}
              duration={duration}
              cardTranslateX={cardTranslateX}
              scale={scale}
            />
          </CustomTouchableOpacity>
        ))}
        {showTapEmoji.current && (
          <Animated.View style={[styles.LottieContainer, lottieAnimatedStyle]} pointerEvents={'none'}>
            <CustomLottieView style={styles.TapLottie} source={LottieTapToReveal} autoPlay={true} loop={true} />
            <CustomText style={styles.TapText}>Tap to reveal card</CustomText>
          </Animated.View>
        )}
      </Animated.View>
    )
  },
)
