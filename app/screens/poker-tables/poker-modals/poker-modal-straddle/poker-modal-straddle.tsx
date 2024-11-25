import { CustomFastText, CustomTouchableOpacity } from '@components'
import { PokerTableType, useStores } from '@models'
import { getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'

import { styles } from './poker-modal-straddle.styles'

export interface PokerModalStraddleRef {
  show: () => void
  hide: () => void
}

export interface PokerModalStraddleProps {
  ref?: Ref<PokerModalStraddleRef>
  table: PokerTableType
}

export const PokerModalStraddle: React.FunctionComponent<PokerModalStraddleProps> = memo(forwardRef((props, ref: Ref<PokerModalStraddleRef>) => {
  const { table } = props
  const store = useStores()

  const [showStraddleButton, setStraddleButtonVisibility] = useState(false)
  const timeoutRef = useRef<Timeout>(null)

  const hide = useRef(() => {
    setStraddleButtonVisibility(false)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }).current

  const show = useRef(() => {
    timeoutRef.current && clearTimeout(timeoutRef.current)
    setStraddleButtonVisibility(true)
    timeoutRef.current = setTimeout(hide, DURATION_BLOCKS.STRADDLE_IDLE_TIMEOUT)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onStraddlePress = useRef(() => {
    table.c?.setStraddle(true)
    const gameState = table?.c?.gameState
    trackEventCleverTap(TRACK_EVENTS.STRADDLE_EVENT, store.AuthStore, {
      big_blind: gameState.gameBigBlind,
      list_type: getGameListType(gameState),
      game_type: gameState.gameType,
      table_id: table.roomId,
      hand_id: gameState.gameHandId
    })
  }).current

  if (!showStraddleButton) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onStraddlePress}>
      <CustomFastText style={styles.StraddleButtonText}>{'Straddle'}</CustomFastText>
    </CustomTouchableOpacity>
  )
}))

PokerModalStraddle.displayName = 'PokerModalStraddle'
