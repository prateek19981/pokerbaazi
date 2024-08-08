import { colors } from '@theme'
import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming
} from 'react-native-reanimated'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new.ts'
import { styles } from './block-rabbit-cards.styles'
import { AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { CustomImage, CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import { useStores } from '@models'
import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { getGameListType } from '../../../../../utils/game'
import { View } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import { Device } from '@baazi-games/rn-utils-device'
import { CardType, DeckType, getImage, getPokerDeckCardImage } from '@assets'

interface RabbitCardRef {
  flipCard: () => Promise<boolean | undefined>
  spreadCard: (animate?: boolean) => void
}

interface RabbitCardProps {
  ref: Ref<RabbitCardRef>
  card: CardType
  deck: DeckType
  translateX: number
  updateFinished: () => void
  scale: SharedValue<number>
  onPress: FunctionType
}

const RabbitCard: React.FunctionComponent<RabbitCardProps> = memo(forwardRef((props: RabbitCardProps, ref: Ref<RabbitCardRef>) => {

  const { card = 'CB', deck = 'classic', translateX, updateFinished, scale, onPress } = props
  const rCardTranslateX = useSharedValue(0, true)
  const flipProgress = useSharedValue(0, true)

  const rabbitAnimatedStyle = useAnimatedStyle(() => {
    return { transform: [{ scale: scale.value }] }
  }, [])

  const rabbitCardContainer = useAnimatedStyle(() => {
    return { opacity: flipProgress.value < 0.5 ? 1 : 0 }
  }, [])

  const rabbitCardAnimatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0], Extrapolation.CLAMP)
    return {
      transform: [
        { translateX: rCardTranslateX.value },
        { rotateY: `${rotate}deg` }
      ]
    }
  }, [])

  const flipCard = () => {
    return new Promise<boolean | undefined>((resolve) => {
      flipProgress.value = withDelay(
        DURATION_BLOCKS.RABBIT_CARDS_FLIP_DELAY,
        withTiming(1, { duration: DURATION_BLOCKS.RABBIT_CARDS_FLIP }, (finished) => {
          runOnJS(resolve)(finished)
        })
      )
    })
  }

  const spreadCard = (animate: boolean = true) => {
    if (animate) {
      rCardTranslateX.value = withDelay(
        DURATION_BLOCKS.RABBIT_CARDS_SPREAD_DELAY,
        withTiming(translateX, { duration: DURATION_BLOCKS.RABBIT_CARDS_SPREAD }, (isFinished) => {
          isFinished && runOnJS(updateFinished)()
        })
      )
    } else {
      rCardTranslateX.value = withTiming(translateX, { duration: 10 }, (isFinished) => {
        isFinished && runOnJS(updateFinished)()
      })
    }
  }

  useImperativeHandle(ref, () => ({ spreadCard, flipCard }))

  return (
    <Animated.View style={[styles.CardContainer, rabbitCardAnimatedStyle, styles.CardSizeStyle]} onTouchStart={onPress}>
      <CustomImage source={getPokerDeckCardImage(deck, card)} style={styles.Card} contentFit={'contain'} />
      <CustomImage tintColor={deck === 'bigFoot' ? colors.palette.white : colors.palette.blue0C5} source={getImage('rabbit_icon_black_small')} style={styles.RabbitOnCard} contentFit={'contain'} />
      <Animated.View style={[styles.CardBack, rabbitCardContainer]}>
        <ReanimatedCustomImage source={getImage('rabbit_icon_white_big')} style={[styles.Rabbit, rabbitAnimatedStyle]} contentFit={'contain'} />
      </Animated.View>
    </Animated.View>
  )
}))

export interface BlockRabbitCardsRef {
  runCards: (params: any, betRoundName: string) => void
  initCards: (theme: any) => void
  reset: () => void
}

interface BlockRabbitCardsProps {
  ref: Ref<BlockRabbitCardsRef>
  table: PokerTableViewNew
}

interface RabbitData {
  cards: CardType[]
  translateX: number
}

const InitialRabbitData: RabbitData = {
  cards: [],
  translateX: 0
}

const RabbitCardsContainer = Device.isIOS ? CustomTouchableOpacity : TouchableWithoutFeedback

export const BlockRabbitCards = memo(forwardRef((props: BlockRabbitCardsProps, ref: Ref<BlockRabbitCardsRef>) => {
  const { table } = props

  const store = useStores()

  const scale = useSharedValue(1, true)

  const [rabbitData, setRabbitData] = useState<RabbitData>(InitialRabbitData)
  const eventName = useRef<string>('')
  const finished = useRef<boolean>(false)
  const finishedCount = useRef<number>(0)
  const isCardHidden = useRef<boolean>(true)
  const deck = useRef<DeckType>('classic')
  const rabbitCardRefs = useRef<Array<RabbitCardRef | null>>([])
  const hideRabbitTimeout = useRef<any>(null)

  const animateRabbit = useRef(() => {
    const showCardBack = isCardHidden.current || !finished.current
    if (showCardBack) {
      scale.value = withRepeat(withTiming(0.85, { duration: DURATION_BLOCKS.RABBIT_BLINK }), -1, true)
    } else {
      scale.value = withTiming(0, { duration: DURATION_BLOCKS.RABBIT_ICON_HIDE })
    }
  }).current


  const flipAndSpreadRabbit = useRef(() => {
    rabbitCardRefs.current.forEach((cardRef) => {
      cardRef?.flipCard().then(() => cardRef?.spreadCard(true))
    })
  }).current

  const flipAndSpreadRabbitTurn = useRef(() => {
    rabbitCardRefs.current[0]?.spreadCard(false)
    rabbitCardRefs.current[1]?.spreadCard(false)
    rabbitCardRefs.current[0]?.flipCard()
    rabbitCardRefs.current[1]?.flipCard()
  }).current


  const runCards = useRef((params: any, betRoundName: string) => {
    if (!isCardHidden.current) return

    const translateX = Number(styles.CardSizeStyle.width) * (table?.c?.gameState?.openCards?.length || 0)
    setRabbitData({ cards: params?.openCards, translateX })

    clearTimeout(hideRabbitTimeout.current)
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    scale.value = withTiming(0.5, { duration: DURATION_BLOCKS.RABBIT_CLICK })
    isCardHidden.current = false
    store.PokerTables.hideRabbitTapEmoji()

    if (params?.openCards?.length === 2) {
      // Rabbit after flop opened
      flipAndSpreadRabbitTurn()
    } else {
      flipAndSpreadRabbit()
    }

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
    if (rabbitData.cards?.length > 0 && finishedCount.current === rabbitData.cards?.length) {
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
      {rabbitData.cards.map((card: CardType, index: number) => (
        <RabbitCardsContainer activeOpacity={1} onPress={onRabbitCardPress} key={index}>
          <RabbitCard
            ref={ref => { rabbitCardRefs.current[index] = ref }}
            card={card}
            deck={deck.current}
            translateX={Number(styles.CardSizeStyle.width) * index * 1.02}
            updateFinished={updateFinished}
            scale={scale}
            onPress={onRabbitCardPress}
          />
        </RabbitCardsContainer>
      ))}
    </View>
  )
}))
