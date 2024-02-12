import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, {
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'
import { cards } from '../block-open-cards/block-card.assets'
import { normalizeCard } from '../../import/use-game-events'
import { styles } from './block-rabbit-cards.styles'
import { AppHaptics, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { CustomImage, CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import { useStores } from '@models'
import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { getGameListType } from '../../../../../utils/game'
import { View } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { BlockRabbitCardsProps, BlockRabbitCardsRef, InitialRabbitData, RabbitData } from './block-rabbit-cards.props'
import { Device } from '@baazi-games/rn-utils-device'

interface RabbitCardRef {
  spreadRabbit: () => void
}

interface RabbitCardProps {
  ref: Ref<RabbitCardRef>
  card: string
  deck: string
  translateX: number
  updateFinished: () => void
  scale: SharedValue<number>
  cardTranslateX: SharedValue<number>
  onPress: FunctionType
}

const RabbitCard: React.FunctionComponent<RabbitCardProps> = memo(forwardRef((props: RabbitCardProps, ref: Ref<RabbitCardRef>) => {

  const { card = 'RB', deck = 'classic', translateX, updateFinished, scale, cardTranslateX, onPress } = props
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
      rCardTranslateX.value = withTiming(translateX, { duration: DURATION_BLOCKS.RABBIT_SPREAD }, (isFinished) => isFinished && runOnJS(updateFinished)())
    }
  }))

  const cardImageSource = cards[deck][card]
  return (
      <Animated.View style={[styles.CardContainer, rabbitCardAnimatedStyle, styles.CardSizeStyle]} onTouchStart={onPress}>
        <CustomImage source={cardImageSource} style={styles.Card} resizeMode={'contain'} />
        <Animated.View style={[styles.CardBack, upperCardAnimatedStyle]} />
        <Animated.View style={[styles.CardBack, lowerCardAnimatedStyle]} />
        <ReanimatedCustomImage source={images['image_rabbit']} style={[styles.Rabbit, styles.RabbitStyle, rabbitAnimatedStyle]} resizeMode={'contain'} />
      </Animated.View>
  )
}))

const RabbitCardsContainer = Device.isIOS ? CustomTouchableOpacity : TouchableWithoutFeedback

export const BlockRabbitCards: React.FunctionComponent<BlockRabbitCardsProps> = memo(forwardRef((props: BlockRabbitCardsProps, ref: Ref<BlockRabbitCardsRef>) => {
  const { table } = props

  const store = useStores()

  const scale = useSharedValue(1, true)
  const cardTranslateX = useSharedValue(Number(styles.CardSizeStyle.width) * 0.9, true)

  const [rabbitData, setRabbitData] = useState<RabbitData>(InitialRabbitData)
  const eventName = useRef('')
  const finished = useRef<boolean>(false)
  const finishedCount = useRef<number>(0)
  const isCardHidden = useRef<boolean>(true)
  const deck = useRef<string>('classic')
  const rabbitCardRefs = useRef<any[]>([])
  const hideRabbitTimeout = useRef<any>(null)

  const animateRabbit = useRef(() => {
    const showCardBack = isCardHidden.current || !finished.current

    if (showCardBack) scale.value = withRepeat(withTiming(0.85, { duration: DURATION_BLOCKS.RABBIT_BLINK }), -1, true)
    else {
      scale.value = withDelay(DURATION_BLOCKS.RABBIT_CLICK_DELAY, withTiming(0, { duration: DURATION_BLOCKS.RABBIT_ICON_HIDE }))
      cardTranslateX.value = withDelay(DURATION_BLOCKS.RABBIT_CLICK_DELAY, withTiming(Number(styles.CardSizeStyle.width) * 2, { duration: DURATION_BLOCKS.RABBIT_REVEAL }))
    }
  }).current

  const spreadRabbitCards = useRef(() => {
    rabbitCardRefs.current.forEach(cardRef => {
      cardRef?.spreadRabbit()
    })
  }).current

  const runCards = useRef((params: any, betRoundName: string) => {
    if (!isCardHidden.current) return

    const translateX = Number(styles.CardSizeStyle.width) * (table?.c?.gameState?.openCards?.length || 0)
    setRabbitData({ cards: params?.openCards.map(normalizeCard), translateX })

    clearTimeout(hideRabbitTimeout.current)
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    scale.value = withTiming(0.5, { duration: DURATION_BLOCKS.RABBIT_CLICK })
    isCardHidden.current = false
    store.PokerTables.hideRabbitTapEmoji()
    spreadRabbitCards()

    const gameState = table?.c?.gameState
    trackCustomEventFirebase(eventName.current, store.AuthStore, {
      big_blind: gameState.gameBigBlind,
      list_type: getGameListType(gameState),
      game_type: gameState.gameType,
      table_id: table.roomId,
      hand_id: gameState.gameHandId,
      tournament_name: gameState.tourneyId,
      tournament_table_id: gameState.isTourney ? table.roomId : null,
      bet_round: betRoundName,
    })
  }).current

  const reset = useRef(() => {
    clearTimeout(hideRabbitTimeout.current)
    setRabbitData(InitialRabbitData)
  }).current

  const initCards = useRef((theme: any) => {
    cardTranslateX.value = Number(styles.CardSizeStyle.width) * 0.9
    scale.value = 1
    finished.current = false
    finishedCount.current = 0
    isCardHidden.current = true
    deck.current = theme.frontCardType
    eventName.current = TRACK_EVENTS.RABBIT_BUTTON_CLICKED

    const translateX = Number(styles.CardSizeStyle.width) * (table?.c?.gameState?.openCards?.length || 0)
    setRabbitData({ cards: [''], translateX })
    animateRabbit()
    clearTimeout(hideRabbitTimeout.current)
    hideRabbitTimeout.current = setTimeout(() => {
      reset()
    }, DURATION_BLOCKS.RABBIT_IDLE_TIMEOUT)
  }).current

  useImperativeHandle(ref, () => ({ runCards, initCards, reset, }))

  const updateFinished = useCallback(() => {
    finishedCount.current += 1
    if (rabbitData.cards.length > 0 && finishedCount.current === rabbitData.cards.length) {
      finished.current = true
      animateRabbit()
    }
  }, [rabbitData])

  const onRabbitCardPress = useRef(() => {
    eventName.current = TRACK_EVENTS.RABBIT_CARD_CLICKED
    table?.c?.rabbitRunCardsRequest()
  }).current

  if (!rabbitData.cards?.length) {
    return null
  }

  return (
    <View style={[styles.Container, { transform: [{ translateX: rabbitData.translateX }] }]}>
      {rabbitData.cards.map((card: string, index: number) => (
        <RabbitCardsContainer activeOpacity={1} onPress={onRabbitCardPress} key={index}>
          <RabbitCard
            ref={ref => { rabbitCardRefs.current[index] = ref }}
            card={card}
            deck={deck.current}
            translateX={Number(styles.CardSizeStyle.width) * index * 1.02}
            updateFinished={updateFinished}
            cardTranslateX={cardTranslateX}
            scale={scale}
            onPress={onRabbitCardPress}
          />
        </RabbitCardsContainer>
      ))}
    </View>
  )
}))
