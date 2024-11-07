import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, { Extrapolation, interpolate, runOnJS, SharedValue, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

import { CustomImage, CustomTouchableOpacity, CustomView, ReanimatedCustomImage } from '@components'
import { AppHaptics, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { CardType, DeckType, getImage, getPokerDeckCardImage } from '@assets'
import { PokerTableType, useStores } from '@models'

import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { getGameListType } from '../../../../../utils/game'

import { doubleBoardSize, size, styles } from './block-rabbit-cards.styles'
import { CurrentTheme } from '../../../../../models/poker-tables/poker-table-view-new'
import { getTranslateY } from '../block-open-cards/block-card'

interface RabbitCardRef {
  flipCard: () => Promise<boolean | undefined>
  spreadCard: (animate?: boolean) => void
}

interface RabbitCardProps {
  card: CardType
  deck: DeckType
  translateX: number
  updateFinished: () => void
  scale: SharedValue<number>
  onPress: FunctionType
  isDoubleBoard: boolean
}

const RabbitCard: React.FunctionComponent<RabbitCardProps> = memo(forwardRef((props: RabbitCardProps, ref: Ref<RabbitCardRef>) => {

  const { card = 'CB', deck = 'classic', translateX, updateFinished, scale, onPress, isDoubleBoard } = props
  const rCardTranslateX = useSharedValue(0, true)
  const flipProgress = useSharedValue(0, true)

  const rabbitAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }), [])

  const rabbitCardContainer = useAnimatedStyle(() => ({
    opacity: flipProgress.value < 0.5 ? 1 : 0
  }), [])

  const rabbitCardAnimatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0], Extrapolation.CLAMP)
    return {
      transform: [
        { translateX: rCardTranslateX.value },
        { rotateY: `${rotate}deg` }
      ]
    }
  }, [])

  const flipCard = (): Promise<boolean | undefined> => (
    new Promise<boolean | undefined>((resolve) => {
      flipProgress.value = withDelay(
        DURATION_BLOCKS.RABBIT_CARDS_FLIP_DELAY,
        withTiming(1, { duration: DURATION_BLOCKS.RABBIT_CARDS_FLIP }, (finished) => {
          runOnJS(resolve)(finished)
        })
      )
    })
  )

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
    <Animated.View style={[styles.CardContainer, rabbitCardAnimatedStyle, isDoubleBoard ? styles.DoubleBoardCardSizeStyle : styles.CardSizeStyle]} onTouchStart={onPress}>
      <CustomImage source={getPokerDeckCardImage(deck, card)} style={styles.Card} contentFit={'contain'} />
      <Animated.View style={[styles.CardBack, rabbitCardContainer]}>
        <ReanimatedCustomImage source={getImage('rabbit_icon_white_big')} style={[styles.Rabbit, isDoubleBoard && styles.DoubleBoardRabbit, rabbitAnimatedStyle]} contentFit={'contain'} />
      </Animated.View>
    </Animated.View>
  )
}))

export interface RabbitCards {
  openCards: CardType[][]
  isDoubleBoard: boolean
}

export interface BlockRabbitCardsRef {
  runCards: (params: RabbitCards, betRoundName: string) => void
  initCards: (theme: CurrentTheme) => void
  reset: () => void
}

interface BlockRabbitCardsProps {
  table: PokerTableType
}

interface RabbitData {
  cards: CardType[][]
  translateX: number
  isDoubleBoard: boolean
}

const InitialRabbitData: RabbitData = {
  cards: [[]],
  translateX: 0,
  isDoubleBoard: false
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
  const rabbitCardRefs = useRef<Array<RabbitCardRef[] | null[]>>([[], []])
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
    rabbitCardRefs.current.forEach((cardRefs) => {
      cardRefs.forEach(cardRef => {
        cardRef?.flipCard().then(() => cardRef?.spreadCard(true))
      })
    })
  }).current

  const flipAndSpreadRabbitTurn = useRef(() => {
    rabbitCardRefs.current.forEach((cardRefs) => {
      cardRefs.forEach(cardRef => {
        cardRef?.spreadCard(false)
      })
      cardRefs.forEach(cardRef => {
        cardRef?.flipCard()
      })
    })
  }).current

  const getOpenCardsLength = useCallback((isDoubleBoard: boolean, openCards?: CardType[][]): number => {
    let openCardsLength = table?.c?.gameState?.openCards.filter(card => card !== '' && card !== null).length
    if (openCards) {
      openCardsLength = openCards?.reduce((total: number, curr: CardType[]): number => total + curr.length, 0)
    }
    return isDoubleBoard ? openCardsLength / 2 : openCardsLength
  }, [table])

  const getTranslateX = (isDoubleBoard: boolean): number => {
    const openCardsCount = getOpenCardsLength(isDoubleBoard)
    const initalTranslate = (isDoubleBoard ? styles.DoubleBoardCardSizeStyle.margin : styles.CardSizeStyle.margin ?? 0) * 0.5
    return initalTranslate + Number(isDoubleBoard ? (styles.DoubleBoardCardSizeStyle.width + styles.DoubleBoardCardSizeStyle.margin) : (styles.CardSizeStyle.width + styles.CardSizeStyle.margin)) * (openCardsCount || 0)
  }

  const runCards = useRef((params: RabbitCards, betRoundName: string): void => {
    if (!isCardHidden.current) return

    const isDoubleBoard = params.isDoubleBoard
    const translateX = getTranslateX(isDoubleBoard)
    setRabbitData({ cards: params?.openCards, translateX, isDoubleBoard })

    clearTimeout(hideRabbitTimeout.current)
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    scale.value = withTiming(0.5, { duration: DURATION_BLOCKS.RABBIT_CLICK })
    isCardHidden.current = false
    store.PokerTables.hideRabbitTapEmoji()

    const rabbitCardsLength = getOpenCardsLength(isDoubleBoard, params?.openCards)
    setTimeout(() => {
      if (rabbitCardsLength === 2) {
        // Rabbit after flop opened
        flipAndSpreadRabbitTurn()
      } else {
        flipAndSpreadRabbit()
      }
    }, 10)

    const gameState = table?.c?.gameState
    trackCustomEventFirebase(eventName.current, store.AuthStore, {
      big_blind: gameState.gameBigBlind,
      list_type: getGameListType(gameState),
      game_type: gameState.gameType,
      table_id: table.roomId,
      hand_id: gameState.gameHandId,
      tournament_name: gameState.tourneyId,
      tournament_table_id: gameState.isTourney ? table.roomId : null,
      bet_round: betRoundName
    })
  }).current

  const reset = useRef(() => {
    clearTimeout(hideRabbitTimeout.current)
    setRabbitData(InitialRabbitData)
  }).current

  const initCards = useRef((theme: CurrentTheme, isDoubleBoard: boolean = false): void => {
    scale.value = 1
    finished.current = false
    finishedCount.current = 0
    isCardHidden.current = true
    deck.current = theme.frontCardType
    eventName.current = TRACK_EVENTS.RABBIT_BUTTON_CLICKED

    const translateX = getTranslateX(isDoubleBoard)
    setRabbitData({ cards: isDoubleBoard ? [[''], ['']] : [['']], translateX, isDoubleBoard })
    animateRabbit()
    clearTimeout(hideRabbitTimeout.current)
    hideRabbitTimeout.current = setTimeout(() => {
      reset()
    }, DURATION_BLOCKS.RABBIT_IDLE_TIMEOUT)
  }).current

  useImperativeHandle(ref, () => ({ runCards, initCards, reset }))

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
    <>
      {rabbitData.cards.map((cardTypes: CardType[], typeIndex: number) => (
        <CustomView key={typeIndex} style={[
          styles.Container,
          rabbitData.isDoubleBoard && styles.DoubleBoardContainer,
          { transform: [
            { translateX: rabbitData.translateX },
            { translateY: getTranslateY(rabbitData.isDoubleBoard ? doubleBoardSize : size, !!typeIndex) }
          ] }]}>
          {cardTypes.map((card: CardType, index: number) => (
            <RabbitCardsContainer activeOpacity={1} onPress={onRabbitCardPress} key={index}>
              <RabbitCard
                ref={ref => {
                  if (rabbitCardRefs.current[typeIndex]) {
                    rabbitCardRefs.current[typeIndex][index] = ref
                  }
                }}
                card={card}
                deck={deck.current}
                translateX={Number(rabbitData.isDoubleBoard ? (styles.DoubleBoardCardSizeStyle.width + styles.DoubleBoardCardSizeStyle.margin) : (styles.CardSizeStyle.width + styles.CardSizeStyle.margin)) * index}
                updateFinished={updateFinished}
                scale={scale}
                isDoubleBoard={rabbitData.isDoubleBoard}
                onPress={onRabbitCardPress}
              />
            </RabbitCardsContainer>
          ))}
        </CustomView>
      ))}
    </>
  )
}))
