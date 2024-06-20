import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Pressable, View } from 'react-native'
import { styles } from './game-card-tracker.styles'
import { CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import Reanimated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { translate } from '@translate'
import { colors } from '@theme'
import { getImage } from '@assets'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'

const ANIMATION_DURATION = 200

const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2']

const DefaultSuitsState = {
  spade: [],
  diamond: [],
  club: [],
  heart: [],
}

export interface GameCardTrackerRef {
  updateSuits: (suits: any) => void
  hide: () => void
  reset: () => void
  cardTrackerVisibility: (status: boolean) => void
}

export interface GameCardTrackerProps {
  table: PokerTableViewOFC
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
      <CustomImage source={suitImage} style={styles.SuitIcon} resizeMode={'contain'} />
      <CustomFastText style={styles.CountText}>{13 - ranks.length}</CustomFastText>
    </View>
  )
})

interface RanksProps {ranks: string[]}
const Ranks = memo((props: RanksProps) => {
  const { ranks } = props
  return (
    <View style={styles.RankRow}>
      {RANKS.map((rank) => (
        <View key={rank} style={styles.RankContainer}>
          <CustomFastText style={[styles.RankText, !ranks.includes(rank) && styles.RankTextSel]}>{rank}</CustomFastText>
        </View>
      ))}
    </View>
  )
})

export const GameCardTracker = forwardRef((props: GameCardTrackerProps, ref: ForwardedRef<GameCardTrackerRef>) => {
  const { table } = props
  const [cardTrackerVisible, setCardTrackerVisible] = useState(false)
  const [ranksVisible, setRanksVisible] = useState(false)
  const [suits, setSuits] = useState(DefaultSuitsState)
  const suitsRef = useRef(DefaultSuitsState)

  const openProgress = useSharedValue(0, true)

  const style = useAnimatedStyle(() => {
    const translateX = interpolate(openProgress.value, [0, 1], [-250, 0])
    return {
      opacity: openProgress.value,
      transform: [{ translateX }],
    }
  })

  const hide = useRef(() => {
    openProgress.value = withTiming(0, { duration: ANIMATION_DURATION }, () => {
      runOnJS(setRanksVisible)(false)
    })
  }).current

  const show = useRef(() => {
    setRanksVisible(true)
    openProgress.value = withTiming(1, { duration: ANIMATION_DURATION })
  }).current

  const toggleRanksVisiblity = useCallback(() => {
    if (!ranksVisible) { show() }
    else { hide() }
  }, [ranksVisible])

  const cardTrackerVisibility = useRef((status: boolean) => {
    setCardTrackerVisible(status)
  }).current

  const updateSuits = useRef((data: any) => {
    const newSuits = { ...suitsRef.current, ...data }
    setSuits(newSuits)
    suitsRef.current = newSuits
  }).current

  const reset = useRef(() => {
    setSuits(DefaultSuitsState)
    suitsRef.current = DefaultSuitsState
    hide()
  }).current

  useImperativeHandle(ref, () => ({ updateSuits, hide, reset, cardTrackerVisibility }))

  if (!cardTrackerVisible || table?.isFantasyHand) return null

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
    </>
  )
})
