import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'

import { Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView } from '@components'
import { GameVariants, TOURNEY_TYPE, TOURNEY_TYPE_LABEL } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'

import { PokerModalHandStrengthProps, PokerModalHandStrengthRef } from './poker-modal-hand-strength.props'
import { styles } from './poker-modal-hand-strength.styles'

export const HAND_STRENGTH = [
  { rank: 'High Card', color: colors.palette.orange05 },
  { rank: 'One Pair', color: colors.palette.orange805 },
  { rank: 'Two Pair', color: colors.palette.orange505 },
  { rank: 'Three of a Kind', color: colors.palette.orange205 },
  { rank: 'Straight', color: colors.palette.orange10 },
  { rank: 'Flush', color: colors.palette.greenF00 },
  { rank: 'Full House', color: colors.palette.green600 },
  { rank: 'Four of a Kind', color: colors.palette.green337 },
  { rank: 'Straight Flush', color: colors.palette.green2A },
  { rank: 'Royal Flush', color: colors.palette.green2A }
]

const DEFAULT_HAND_STRENGTH = {
  handStrengthText: '',
  selectionPosition: Device.screenHeight * 2,
  barColors: new Array(HAND_STRENGTH.length).fill(0).map(() => ({ color: colors.palette.grey557 }))
}

export const PokerModalHandStrength: React.FunctionComponent<any> = memo(forwardRef((props: PokerModalHandStrengthProps, ref: Ref<PokerModalHandStrengthRef>) => {

  const { table } = props

  const store = useStores()
  const [isBarVisible, setIsBarVisible] = useState<boolean | null>(null)
  const [isRankModalVisible, setIsRankModalVisible] = useState<boolean>(false)
  const [handStrengths, setHandStrengths] = useState([DEFAULT_HAND_STRENGTH])

  const reset = useCallback(() => {
    setHandStrengths([DEFAULT_HAND_STRENGTH])
  }, [handStrengths])

  const hide = useCallback(() => {
    setIsBarVisible(false)
    setIsRankModalVisible(false)
    reset()
  }, [handStrengths, isBarVisible])

  const show = useCallback((ranks: string[]) => {
    setIsBarVisible(true)

    if (!ranks.length) return

    const handStrengthsData: { handStrengthText: string; selectionPosition: number; barColors: { color: string }[] }[] = []
    ranks.forEach((rank, index) => {
      const rankIndex = HAND_STRENGTH.findIndex(hand => String(hand.rank).toLowerCase() === String(rank).toLowerCase())

      if (rank && rankIndex >= 0) {
        const handStrengthText = rankIndex >= 0
          ? HAND_STRENGTH[rankIndex]?.rank
          : handStrengths[0].handStrengthText
        const selectionPosition = rankIndex >= 0
          ? (9 - rankIndex - index) * 43.7 * Device.tableScale + (8 + (index * 4)) * Device.tableScale
          : handStrengths[0].selectionPosition

        const barColors: { color: string }[] = []
        HAND_STRENGTH.forEach((_, index) => {
          if (index <= rankIndex) {
            barColors.push({ color: HAND_STRENGTH[index].color })
          } else {
            barColors.push({ color: colors.palette.grey557 })
          }
        })

        handStrengthsData.push({ handStrengthText, selectionPosition, barColors })
      }
    })

    setHandStrengths(handStrengthsData)
  }, [handStrengths])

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

  useImperativeHandle(ref, () => ({ show, hide, reset }))

  return (
    <>
      {isBarVisible
        ? <CustomTouchableOpacity style={[styles.Container, handStrengths.length > 1 && styles.DoubleContainer]} onPress={toggleRankModal}>
          {handStrengths.map((handStrength, handIndex) => <CustomView key={`${handStrength}-${handIndex}`} style={[styles.HandStrengthContainer, handStrength.handStrengthText ? styles.InnerContainer : null]}>
            <CustomView testID="game-table-hand-strength-meter" style={styles.MeterContainer}>
              {HAND_STRENGTH.map((hand, index) => (
                <View key={`${hand}-${index}`} style={[styles.Bars, { backgroundColor: handStrength.barColors[index].color }]} />
              ))}
            </CustomView>
            {handStrength.handStrengthText
              ? <CustomView style={styles.HandStrengthTextContainer}>
                <CustomFastText style={styles.HandStrengthText}>{handStrength.handStrengthText}</CustomFastText>
              </CustomView>
              : null
            }
          </CustomView>)}
        </CustomTouchableOpacity>
        : null
      }
      {isRankModalVisible
        ? <CustomTouchableOpacity style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}>
          <CustomImage source={images.image_hand_strength_meter} style={styles.ModalContainer} />
          {handStrengths.map((handStrength, index) => {
            const boardText = handStrengths[0]?.handStrengthText === handStrengths[1]?.handStrengthText ? 'Board 1&2' : `Board ${index + 1}`
            return <CustomView key={`${handStrength.handStrengthText}-${index}`} style={[styles.Selection, { zIndex: handStrength.selectionPosition, elevation: handStrength.selectionPosition, transform: [{ translateY: handStrength.selectionPosition }] }]}>
              {handStrengths.length > 1 && <CustomView style={styles.Board}>
                <CustomView style={styles.BoardLeft} />
                <CustomFastText style={styles.BoardText}>{boardText}</CustomFastText>
                <CustomView style={[styles.BoardLeft, styles.BoardRight]} />
              </CustomView>}
            </CustomView>
          })}
        </CustomTouchableOpacity>
        : null
      }
    </>
  )
}))

PokerModalHandStrength.displayName = 'PokerModalHandStrength'
