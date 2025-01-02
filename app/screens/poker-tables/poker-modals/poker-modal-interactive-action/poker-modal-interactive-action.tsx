import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { useStores } from '@models'
import { addCommasToNumber } from '@services'
import { animateTiming, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { forwardRef, JSX, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { EvCashout } from '../../poker-table-view/blocks/block-player/components'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import { HIDE_ACTION_POSITION, SHOW_ACTION_POSITION } from '../constants'
import { InteractiveActionButton } from './components/interactive-action-button'
import { InteractiveTimer } from './components/interactive-timer'

import {
  EVCashoutDetails,
  InteractiveActionButtonData,
  InteractiveActionButtonProps,
  InteractiveActionData,
  InteractiveActionProps,
  InteractiveActionRef,
  InteractiveTimerRefProps
} from './poker-modal-interactive-action.props'
import { styles } from './poker-modal-interactive-action.styles'
import { observer } from 'mobx-react-lite'

const InitialActionData: InteractiveActionData = {
  evCashoutDetails: {
    evCashoutPot: 0,
    evCashoutAmount: 0
  },
  visible: false,
  duration: 10,
  buttons: [],
  lastAction: 0,
  id: ''
}

export const EV_KEYS = {
  accept: [3, 5],
  reject: [4, 6],
  aof: [5, 6],
  cash: [3, 4]
}

const IRITButtonsConfig: InteractiveActionButtonData[] = [
  { id: 0, name: 'Run It Once', image: 'image_action_orange' },
  { id: 1, name: 'Run It Twice', image: 'image_action_green' },
  { id: 2, name: 'Run It Twice⁺¹', image: 'image_action_green' }
]

const InteractiveButtonsConfig: InteractiveActionButtonData[] = [
  ...IRITButtonsConfig,
  { id: 3, name: 'Accept', image: 'image_action_green' },
  { id: 4, name: 'Reject', image: 'image_action_red' },
  { id: 5, name: 'Accept', image: 'image_aof_action_all_in' },
  { id: 6, name: 'Reject', image: 'image_aof_action_fold' }
]

const InteractiveButtonComponent = observer((props: InteractiveActionButtonProps): JSX.Element => {
  const { actionData, bigBlind, onPress, onHide, table } = props

  const actionContainerPosition = useSharedValue(HIDE_ACTION_POSITION, true)

  const actionButtonPositionStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: actionContainerPosition.value }]
  }))

  const ritTimeRef = useRef<InteractiveTimerRefProps>(null)

  const hide = useCallback((): void => {
    animateTiming(
      actionContainerPosition,
      HIDE_ACTION_POSITION,
      { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION },
      (finished: boolean) => {
        if (finished) {
          if (actionData?.evCashoutDetails?.evCashoutPot) {
            table.c?.fireAnimationEvent('table-ev-cashout-acceptance-show', {
              evCashoutInfo: [{ seatId: table?.c?.gameState?.userSeatId, type: EvCashout.Rejected }]
            })
          }
          onHide(actionData.id)
        }
      }
    )
  }, [actionContainerPosition, actionData?.evCashoutDetails?.evCashoutPot, actionData.id, onHide, table.c])

  useEffect(() => {
    ritTimeRef?.current?.start(actionData.duration, hide)
    actionContainerPosition.value = HIDE_ACTION_POSITION
    animateTiming(actionContainerPosition, SHOW_ACTION_POSITION, { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION })
  }, [actionContainerPosition, actionData.duration, hide])

  const isAcceptReject = actionData.buttons.length < 3
  const evCashoutAmount = actionData.evCashoutDetails?.evCashoutAmount
  return (
    <Animated.View style={[styles.Container, actionButtonPositionStyle]}>
      {!evCashoutAmount && <InteractiveTimer ref={ritTimeRef} />}
      <CustomView style={[styles.ButtonContainer, isAcceptReject && styles.ActionInfoButton]}>
        {actionData.buttons.map((button) => {
          const amount = table?.isStackBB ? PokerGameUtils.getFormattedGameBalance(evCashoutAmount ?? 0, bigBlind, table?.isStackBB, true, true) : convertNumberToCommasKLC(evCashoutAmount ?? 0, true, false, false)
          const acceptAmount = isAcceptReject && EV_KEYS.accept.includes(button) && evCashoutAmount ? ` (${amount})` : ''
          return (
            <InteractiveActionButton
              key={button}
              onPress={() => onPress(button, actionData.id)}
              isAof={EV_KEYS.aof.includes(button)}
              imageSource={getImage(InteractiveButtonsConfig[button].image)}
              action={InteractiveButtonsConfig[button].name + acceptAmount}
            />
          )
        })}
      </CustomView>
      <CustomView style={styles.ActionInfoContainer}>
        {evCashoutAmount
          ? (
            <>
              <CustomImage contentFit={'contain'} style={styles.EvCommonBackground} source={getImage('ev_cashout_action_background')} />
              <CustomFastText style={styles.EvCashoutText}>EV CASHOUT</CustomFastText>
              <CustomView style={styles.EvCashoutInfoContainer}>
                <InteractiveTimer ref={ritTimeRef} isEvCashout={true} />
                <CustomView style={styles.EvCashoutPotInfo}>
                  <CustomFastText style={styles.EvCashoutPot}>Pot:</CustomFastText>
                  <CustomFastText style={[styles.EvCashoutPot, styles.EvCashoutPotAmount]}>
                    {table?.isStackBB
                      ? PokerGameUtils.getFormattedGameBalance(
                        actionData.evCashoutDetails?.evCashoutPot ?? 0,
                        bigBlind,
                        table.isStackBB,
                        true,
                        true
                      )
                      : convertNumberToCommasKLC(actionData.evCashoutDetails?.evCashoutPot ?? 0, true, false, false)}
                  </CustomFastText>
                </CustomView>
              </CustomView>
            </>
          )
          : (
            <>
              <CustomImage contentFit={'contain'} style={styles.RitCommonBackground} source={getImage('image_rit_action_background')} />
              {actionData.lastAction
                ? (
                  <CustomFastText numberOfLines={1} style={styles.ActionText}>
                    {InteractiveButtonsConfig[actionData.lastAction].name} ?
                  </CustomFastText>
                )
                : null}
            </>
          )}
      </CustomView>
    </Animated.View>
  )
})

export const PokerModalInteractiveAction = forwardRef((props: InteractiveActionProps, ref: Ref<InteractiveActionRef>) => {
  const { table } = props

  const [actionData, setActionData] = useState<InteractiveActionData>(InitialActionData)
  const stateRef = useRef<'idle' | 'hiding'>('idle')
  const pendingShowRef = useRef<InteractiveActionData | null>(null)
  const store = useStores()
  const hide = (id: string): void => {
    if (id !== actionData.id) return
    if (actionData.visible) {
      stateRef.current = 'hiding'
      setActionData(InitialActionData)

      setTimeout(() => {
        stateRef.current = 'idle'

        if (pendingShowRef.current) {
          const next = pendingShowRef.current
          pendingShowRef.current = null
          setActionData(next)
        }
      }, 50)
    }
  }

  const handlePress = (id: number, actionId: string): void => {
    if (actionData.evCashoutDetails?.evCashoutPot) {
      const isAccept = EV_KEYS.accept.includes(id)
      const evCashoutType = isAccept ? EvCashout.Accepted : EvCashout.Rejected
      const gameState = table?.c?.gameState
      if (gameState) {
        trackEventCleverTap(TRACK_EVENTS.EV_CASHOUT_ACTION_CLICKED, store.AuthStore, {
          game_type: gameState.miniGameTypeId,
          max_players: gameState.gameNumberOfSeats,
          active_players: gameState.userSeats?.length || 0,
          small_blind: gameState.gameSmallBlind,
          big_blind: gameState.gameBigBlind,
          table_id: table?.id,
          action: isAccept ? 'accept' : 'reject'
        })
        table?.c?.fireAnimationEvent('table-ev-cashout-acceptance-show', { evCashoutInfo: [{ seatId: table?.c?.gameState.userSeatId, evCashoutType }] })
      }
      table?.c?.gameEvChopAction(isAccept)
    } else {
      table.c?.interactiveRitActionRequest(id)
    }
    hide(actionId)
  }

  const show = (buttons: number[], duration: number, lastAction: number, id: string, evCashoutDetails?: EVCashoutDetails): void => {
    const newData: InteractiveActionData = {
      visible: true,
      buttons,
      duration,
      lastAction,
      id,
      evCashoutDetails
    }

    if (stateRef.current === 'hiding' || actionData.visible) {
      pendingShowRef.current = newData
      hide(actionData.id)
    } else {
      setActionData(newData)
    }
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!actionData.visible) return null

  return (
    <InteractiveButtonComponent
      actionData={actionData}
      onPress={handlePress}
      onHide={hide}
      table={table}
      bigBlind={table.c?.gameState?.gameBigBlind ?? 1}
    />
  )
})

PokerModalInteractiveAction.displayName = 'PokerModalInteractiveAction'
