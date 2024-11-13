import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'

import { CustomPressable, CustomText } from '@components'

import { PokerModalRejoinProps } from './poker-modal-rejoin.props'
import { styles } from './poker-modal-rejoin.styles'

export const PokerModalRejoin: React.FunctionComponent<PokerModalRejoinProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props

    const [isAutoSitout, setAutoSitOut] = useState<boolean>(false)
    const [showRejoin, setShowRejoin] = useState<boolean>(false)

    const gameState = table?.c?.gameState

    const setData = useRef((isAutoSitout: boolean) => setAutoSitOut(isAutoSitout)).current

    const show = useRef((data) => {
      setShowRejoin(true)
      setData(data)
    }).current

    const hide = useRef(() => setShowRejoin(false)).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onReJoinPress = async () => {
      if (gameState.isAutoSitout) {
        if (table?.newGameEngine) {
          await table.reJoinTable()
        } else {
          await table.c.showNoBalancePopUp(gameState.userSeatId)
        }
      } else {
        if (table?.newGameEngine) {
          await table.reJoinTable()
        } else {
          await table.c.userSitOut(false, 1)
        }
      }
    }

    if (!showRejoin) return null

    return (
      <CustomPressable useRn={true} style={styles.Container} onPress={onReJoinPress}>
        <CustomText style={styles.ReJoinButtonText}>{isAutoSitout ? 'Join Back' : 'Join Now'}</CustomText>
      </CustomPressable>
    )
  })
)

PokerModalRejoin.displayName = 'PokerModalRejoin'
