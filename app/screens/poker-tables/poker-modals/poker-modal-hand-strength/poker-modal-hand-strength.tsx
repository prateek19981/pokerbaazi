import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'

import { Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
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
  { rank: 'Royal Flush', color: colors.palette.green2A },
]

const DEFAULT_HAND_STRENGTH = {
  handStrengthText: '',
  selectionPosition: Device.screenHeight * 2,
  barColors: new Array(HAND_STRENGTH.length).fill(0).map(() => ({ color: colors.palette.grey557 }))
}

export const PokerModalHandStrength: React.FunctionComponent<any> = memo(forwardRef((props: PokerModalHandStrengthProps, ref: Ref<PokerModalHandStrengthRef>) => {

  const { table } = props

  const store = useStores()
  const [isBarVisible, setIsBarVisible] = useState<boolean>(null)
  const [isRankModalVisible, setIsRankModalVisible] = useState<boolean>(false)
  const [handStrength, setHandStrength] = useState(DEFAULT_HAND_STRENGTH)

  const reset = useCallback(() => {
    setHandStrength(DEFAULT_HAND_STRENGTH)
  }, [handStrength])

  const hide = useCallback(() => {
    setIsBarVisible(false)
    setIsRankModalVisible(false)
    reset()
  }, [handStrength, isBarVisible])

  const show = useCallback((rank: string) => {
    setIsBarVisible(true)

    const rankIndex = HAND_STRENGTH.findIndex((handStrength) => {
      return String(handStrength.rank).toLowerCase() === String(rank).toLowerCase()
    })

    if (rank && rankIndex >= 0) {
      const handStrengthText = rankIndex >= 0
        ? HAND_STRENGTH[rankIndex]?.rank
        : handStrength.handStrengthText
      const selectionPosition = rankIndex >= 0
        ? (9 - rankIndex) * 43.7 * Device.tableScale + 8 * Device.tableScale
        : handStrength.selectionPosition

      const barColors = []
      HAND_STRENGTH.forEach((_, index) => {
        if (index <= rankIndex) {
          barColors.push({ color: HAND_STRENGTH[index].color })
        } else {
          barColors.push({ color: colors.palette.grey557 })
        }
      })

      setHandStrength({ handStrengthText, selectionPosition, barColors })
    }
  }, [handStrength, isBarVisible])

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
        ? <CustomTouchableOpacity style={styles.Container} onPress={toggleRankModal}>
            {handStrength.handStrengthText
              ? <View style={styles.HandStrengthTextContainer}>
                  <CustomFastText style={styles.HandStrengthText}>{handStrength.handStrengthText}</CustomFastText>
                </View>
              : null
            }
            <View testID="game-table-hand-strength-meter" style={styles.MeterContainer}>
              {HAND_STRENGTH.map((_, index) => (
                <View key={index} style={[styles.Bars, { backgroundColor: handStrength.barColors[index].color }]} />
              ))}
            </View>
          </CustomTouchableOpacity>
        : null
      }
      {isRankModalVisible
        ? <CustomTouchableOpacity style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}>
            <CustomImage source={images['image_hand_strength_meter']} style={styles.ModalContainer} />
            <View style={[styles.Selection, { transform: [{ translateY: handStrength.selectionPosition }] }]} />
          </CustomTouchableOpacity>
        : null
      }
    </>
  )
}))
