import { getImage } from '@assets'
import { getFormattedPokerHandStrengthByNumber, getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView, Shimmer } from '@components'
import { GameVariants, TOURNEY_TYPE, TOURNEY_TYPE_LABEL } from '@constants'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'

import { Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import React, { FC, forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { SHIMMER_DURATION, SHIMMER_FINAL_POSITION, SHIMMER_INITIAL_POSITION, styles } from './poker-modal-hand-strength.styles'

export const HAND_STRENGTH_COLORS: string[] = [
  colors.palette.orange05,
  colors.palette.orange805,
  colors.palette.orange505,
  colors.palette.orange205,
  colors.palette.greenF00,
  colors.palette.green600,
  colors.palette.green337,
  colors.palette.green11B2,
  colors.palette.green2A,
  colors.palette.green04
]

const getSelectedPosition = (handRank: number, index: number): number => {
  if (handRank >= 0 && index >= 0) {
    return (9 - handRank - index) * (43.7 * Device.tableScale) + (8 + index * 4) * Device.tableScale
  }
  return Device.screenHeight * 2
}

interface IHandStrengthTextComponent {
  handRanks: Array<number>
}

const HandStrengthTextComponent: FC<IHandStrengthTextComponent> = (props) => {
  const { handRanks } = props
  let handStrengthText: string = ''
  if (handRanks.length) {
    handRanks.forEach((handRank: number, index) => {
      if (handRank >= 0) {
        const formattedHandStrengthText = getFormattedPokerHandStrengthByNumber(handRank).handStrength
        if (index === 0) {
          handStrengthText = formattedHandStrengthText
        } else {
          handStrengthText += `, ${formattedHandStrengthText}`
        }
      }
    })
  }
  return <CustomFastText style={styles.HandStrengthText}>{handStrengthText || ' '}</CustomFastText>
}

interface IHandStrengthMeterComponent {
  handRank: number
  handIndex: number
}

const HandStrengthMeterComponent: FC<IHandStrengthMeterComponent> = (props) => {
  const { handRank, handIndex } = props
  return (
    <CustomLinearGradient
      testID={'game-table-hand-strength-meter'}
      colors={['#2F2E2E', colors.palette.black00, '#2F2E2E']}
      useAngle={true}
      angle={90}
      style={[styles.ProgressOuterContainer, handIndex > 0 ? styles.ProgressOuterContainerDB : {}]}
    >
      {Array(HAND_STRENGTH_COLORS.length).fill(0).map((_, index) => (
        <View
          key={`dash-${handIndex}-${index}`}
          style={[
            styles.ProgressSingleBar,
            index === 0 ? styles.ProgressSingleBarNoWidth : {},
            index <= handRank
              ? { backgroundColor: HAND_STRENGTH_COLORS[index] }
              : {}
          ]}
        />
      ))}
    </CustomLinearGradient>
  )
}

export interface PokerModalHandStrengthRef {
  show: (handStrength: string[]) => void
  hide: () => void
  reset: () => void
}

export interface PokerModalHandStrengthProps {
  ref?: Ref<PokerModalHandStrengthRef>
  table: PokerTableType
}

export const PokerModalHandStrength: FC<PokerModalHandStrengthProps> = memo(forwardRef((props, ref: Ref<PokerModalHandStrengthRef>) => {
  const { table } = props

  const store = useStores()
  const [isBarVisible, setIsBarVisible] = useState<boolean | null>(null)
  const [isRankModalVisible, setIsRankModalVisible] = useState<boolean>(false)
  const [handRanks, setHandRanks] = useState<number[]>([-1])
  const [showAnim, setShowAnim] = useState<boolean>(false)

  const reset = useRef(() => {
    setHandRanks([-1])
  }).current

  const hide = useRef(() => {
    setIsBarVisible(false)
    setIsRankModalVisible(false)
    reset()
  }).current

  const show = useCallback((ranks: string[]) => {
    setIsBarVisible(true)
    if (!ranks.length) {
      return
    }

    const newHandRanksData: number[] = []
    let shouldShimmer = false
    ranks.forEach((rank: string, index) => {
      const { handRank } = getFormattedPokerHandStrengthByString(rank)
      if (handRank >= 0) {
        if (handRank >= 1 && handRank > handRanks[index]) {
          shouldShimmer = true
        }
        newHandRanksData.push(handRank)
      }
    })

    if (shouldShimmer) {
      setShowAnim(true)
    }
    setHandRanks(newHandRanksData)
  }, [handRanks])

  const toggleRankModal = useCallback(() => {
    setIsRankModalVisible(!isRankModalVisible)

    const { gameBigBlind, isAllInFold, isZoomGame } = table?.c?.gameState || {}
    const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH

    trackCustomEventFirebase(TRACK_EVENTS.HAND_STRENGTH_METER_CLICKED, store.AuthStore, {
      big_blind: gameBigBlind,
      game_type: GameVariants[table.gameId],
      list_type: TOURNEY_TYPE_LABEL[tournamentTypeId],
      table_id: table?.id
    })
  }, [isRankModalVisible])

  const resetShowAnim = useRef(() => {
    setTimeout(() => {
      setShowAnim(false)
    }, SHIMMER_DURATION)
  }).current

  const ShimmerComponent = useMemo(() => {
    if (!showAnim || !isBarVisible) {
      return null
    }

    return (
      <Shimmer
        highlightContainerStyle={styles.HighlightContainerStyle}
        highlightInnerContainerStyle1={styles.HighlightInnerContainerStyle1}
        highlightInnerContainerStyle2={styles.HighlightInnerContainerStyle2}
        initialPosition={SHIMMER_INITIAL_POSITION}
        finalPosition={SHIMMER_FINAL_POSITION}
        duration={SHIMMER_DURATION}
        onLayout={resetShowAnim}
      />
    )
  }, [showAnim, isBarVisible])

  useImperativeHandle(ref, () => ({ show, hide, reset }))

  return (
    <>
      {isBarVisible
        ? (
          <CustomTouchableOpacity style={styles.Container} onPress={toggleRankModal}>
            <View style={styles.InnerContainer}>
              {handRanks?.map((handRank: number, handIndex: number) => (
                <HandStrengthMeterComponent key={`hand-strength-meter-${handIndex}`} handRank={handRank} handIndex={handIndex} />
              ))}
              {ShimmerComponent}
            </View>
            <HandStrengthTextComponent handRanks={handRanks} />
          </CustomTouchableOpacity>
        )
        : null}
      {isRankModalVisible
        ? (
          <CustomTouchableOpacity style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}>
            <CustomImage source={getImage('hand_rankings_chart')} style={styles.ModalContainer} />
            {handRanks.map((handRank: number, index) => {
              const boardText = handRanks[0] === handRanks[1] ? 'Board 1&2' : `Board ${index + 1}`
              const selectedPosition = getSelectedPosition(handRank, index)
              return (
                <CustomView
                  key={`${handRank}-${index}`}
                  style={[
                    styles.Selection,
                    {
                      zIndex: selectedPosition,
                      elevation: selectedPosition,
                      transform: [{ translateY: selectedPosition }]
                    }
                  ]}
                >
                  {handRanks.length > 1 && (
                    <CustomView style={styles.Board}>
                      <CustomView style={styles.BoardLeft} />
                      <CustomFastText style={styles.BoardText}>{boardText}</CustomFastText>
                      <CustomView style={[styles.BoardLeft, styles.BoardRight]} />
                    </CustomView>
                  )}
                </CustomView>
              )
            })}
          </CustomTouchableOpacity>
        )
        : null}
    </>
  )
}))

PokerModalHandStrength.displayName = 'PokerModalHandStrength'
