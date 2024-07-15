import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Pressable, View } from 'react-native'
import { styles } from './game-card-tracker-client.styles'
import { AnimationType, CustomFastText, CustomImage, CustomLottieView, CustomPressable, CustomTouchableOpacity, Icon } from '@components'
import Reanimated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { translate } from '@translate'
import { colors } from '@theme'
import { CardType, getImage, Lotties } from '@assets'
import { Board } from '@services'
import { DealCards } from '@baazi-games/connector-services/connector-ws/methods/ofc/modals'
import { useStores } from '@models'

const ANIMATION_DURATION = 200

const AllRanks = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2'] as const
type AllRanksType = typeof AllRanks[number]

interface ICardTrackerClientCards {
  spade: AllRanksType[]
  diamond: AllRanksType[]
  club: AllRanksType[]
  heart: AllRanksType[]
}

export interface IGameCardTrackerClientRef {
  updateSuitsBoard: (boards: Board[]) => void
  updateSuitsDeal: (allDealCards: DealCards[]) => void
  reset: () => void
}

interface IGameCardTrackerClientProps {

}

interface SuitIconProps {suit: string, ranks: string[]}
const SuitIcon = memo((props: SuitIconProps) => {
  const { suit, ranks } = props
  let suitImage
  switch (suit) {
    case 'club':
      suitImage = getImage('suit_club_green_filled')
      break
    case 'spade':
      suitImage = getImage('suit_spade_black_filled')
      break
    case 'diamond':
      suitImage = getImage('suit_diamond_blue_filled')
      break
    case 'heart':
      suitImage = getImage('suit_heart_red_filled')
      break
    default:
      suitImage = getImage('suit_spade_black_filled')
  }
  return (
    <View>
      <CustomImage source={suitImage} style={styles.SuitIcon} contentFit={'contain'} />
      <CustomFastText style={styles.CountText}>{13 - ranks.length}</CustomFastText>
    </View>
  )
})

interface RanksProps {ranks: string[]}
const Ranks = memo((props: RanksProps) => {
  const { ranks } = props
  return (
    <View style={styles.RankRow}>
      {AllRanks.map((rank) => (
        <View key={rank} style={styles.RankContainer}>
          <CustomFastText style={[styles.RankText, !ranks.includes(rank) && styles.RankTextSel]}>{rank}</CustomFastText>
        </View>
      ))}
    </View>
  )
})

const GameCardTrackerClientComponent = forwardRef((props: IGameCardTrackerClientProps, ref: ForwardedRef<IGameCardTrackerClientRef>) => {
  const store = useStores()
  const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig

  const [ranksVisible, setRanksVisible] = useState(false)
  const [visibleCards, setVisibleCards] = useState<CardType[]>([])
  const [pointerVisible, setPointerVisible] = useState(store.AppStateStore.isOFPCardTrackerTipVisible)

  const ofcTipCardTrackerMessage = useMemo(() => {
    return ofcTipConfig?.ofcTipCardTrackerMessage || translate('ofc.ofcTipCardTrackerMessage')
  }, [ofcTipConfig])

  const suits: ICardTrackerClientCards = useMemo(() => {
    const newSuits: ICardTrackerClientCards = {
      spade: [],
      diamond: [],
      club: [],
      heart: [],
    }
    visibleCards.forEach(card => {
      let rank = card.slice(0, -1)
      if (rank === 'T') { rank = '10' }
      if (card && card[card.length - 1] === 'D') {
        newSuits.diamond.push(rank as AllRanksType)
      } else if (card && card[card.length - 1] === 'H') {
        newSuits.heart.push(rank as AllRanksType)
      } else if (card && card[card.length - 1] === 'S') {
        newSuits.spade.push(rank as AllRanksType)
      } else if (card && card[card.length - 1] === 'C') {
        newSuits.club.push(rank as AllRanksType)
      }
    })
    return newSuits
  }, [visibleCards])

  const openProgress = useSharedValue(0, true)

  const style = useAnimatedStyle(() => {
    const translateX = interpolate(openProgress.value, [0, 1], [-250, 0])
    return {
      opacity: openProgress.value,
      transform: [{ translateX }],
    }
  })

  const hidePointer = useRef(() => {
    setPointerVisible(false)
    store.AppStateStore.setIsOFPCardTrackerTipVisible(false)
  }).current

  const hide = useRef(() => {
    openProgress.value = withTiming(0, { duration: ANIMATION_DURATION }, () => {
      runOnJS(setRanksVisible)(false)
    })
  }).current

  const show = useRef(() => {
    hidePointer()
    setRanksVisible(true)
    openProgress.value = withTiming(1, { duration: ANIMATION_DURATION })
  }).current

  const toggleRanksVisiblity = useCallback(() => {
    if (!ranksVisible) { show() }
    else { hide() }
  }, [ranksVisible])

  const updateSuitsBoard = useCallback((boards: Board[]) => {
    if (boards?.length) {
      boards.forEach(board => {
        [...board.cards, ...board.discards].forEach((newCard: CardType) => {
          if (newCard && newCard !== 'CB' && !visibleCards.includes(newCard)) {
            setVisibleCards(prevState => [...prevState, newCard])
          }
        })
      })
    }
  }, [visibleCards])

  const updateSuitsDeal = useCallback((allDealCards: DealCards[]) => {
    if (allDealCards?.length) {
      allDealCards.forEach(dealCards => {
        dealCards?.cards.forEach((newCard: CardType) => {
          if (newCard && newCard !== 'CB' && !visibleCards.includes(newCard)) {
            setVisibleCards(prevState => [...prevState, newCard])
          }
        })
      })
    }
  }, [visibleCards])

  const reset = useRef(() => {
    setVisibleCards([])
    hide()
  }).current

  useImperativeHandle(ref, () => ({ updateSuitsBoard, updateSuitsDeal, reset }))

  const PointerComponent = useMemo(() => {
    if (pointerVisible) {
      return (
        <CustomPressable animationType={AnimationType.OPACITY} style={styles.PointerLottieContainer} pointerEvents={'box-only'} onPress={show}>
          <CustomLottieView style={styles.PointerLottie} source={Lotties.TutorialFingerGesture} resizeMode={'contain'} loop={true} autoPlay={true} />
          <View style={styles.CardTrackerHelperTextContainer}>
            <CustomFastText style={styles.CardTrackerHelperText}>{ofcTipCardTrackerMessage}</CustomFastText>
          </View>
        </CustomPressable>
      )
    }
    return null
  }, [pointerVisible, ofcTipCardTrackerMessage])

  return (
    <>
      <CustomTouchableOpacity
        style={[styles.Container, ranksVisible && styles.BorderRadius0]}
        activeOpacity={0.8}
        onPress={toggleRanksVisiblity}
      >
        <Icon name="card-counter-left-arrow" size={14} style={ranksVisible ? styles.LeftArrow : styles.RightArrow } color={colors.palette.green999} />
        {Object.keys(suits).map((suit) => (
          <SuitIcon key={suit} suit={suit} ranks={suits[suit]} />
        ))}
      </CustomTouchableOpacity>

      {ranksVisible ? (
        <CustomTouchableOpacity style={styles.TrackerBackground} activeOpacity={1} onPress={toggleRanksVisiblity}>
          <Reanimated.View style={[styles.CardTrackerContainer, style]}>
            <View style={styles.CardTrackerTextContainer}>
              <CustomFastText style={styles.CardTrackerText}>{translate('ofc.cardTracker')}</CustomFastText>
            </View>
            <View style={styles.RanksContainer}>
              {Object.keys(suits).map((suit) => (
                <Ranks key={suit} ranks={suits[suit]} />
              ))}
            </View>
          </Reanimated.View>
        </CustomTouchableOpacity>
      ) : null}
      {PointerComponent}
    </>
  )
})

export const GameCardTrackerClient = memo(GameCardTrackerClientComponent)
