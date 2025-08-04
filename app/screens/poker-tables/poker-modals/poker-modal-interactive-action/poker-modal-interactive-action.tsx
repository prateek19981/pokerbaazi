import { getImage, Lotties } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomFastText, CustomImage, CustomLottieView, CustomLottieViewRef, CustomView } from '@components'
import { useStores } from '@models'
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
import { colors } from '@theme'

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

const IRITButtonsConfigOld: InteractiveActionButtonData[] = [
  { id: 0, name: 'Run It Once', image: 'image_action_orange' },
  { id: 1, name: 'Run It Twice', image: 'image_action_green' },
  { id: 2, name: 'Run It Twice⁺¹', image: 'image_action_green' }
]

const InteractiveButtonsConfigOld: InteractiveActionButtonData[] = [
  ...IRITButtonsConfigOld,
  { id: 3, name: 'Accept', image: 'image_action_green' },
  { id: 4, name: 'Reject', image: 'image_action_red' },
  { id: 5, name: 'Accept', image: 'image_aof_action_all_in' },
  { id: 6, name: 'Reject', image: 'image_aof_action_fold' }
]

const InteractiveButtonComponentOld = observer((props: InteractiveActionButtonProps): JSX.Element => {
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
    animateTiming(actionContainerPosition, SHOW_ACTION_POSITION, { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION }, (finished: boolean) => {
      if (finished) {
        actionContainerPosition.value = SHOW_ACTION_POSITION
      }
    })
  }, [actionData.duration, hide])

  const isAcceptReject = actionData.buttons.length < 3
  const evCashoutAmount = actionData.evCashoutDetails?.evCashoutAmount

  return (
    <Animated.View style={[styles.ContainerOld, actionButtonPositionStyle]}>
      {!evCashoutAmount && <InteractiveTimer ref={ritTimeRef} />}
      <CustomView style={[styles.ButtonContainerOld, isAcceptReject && styles.ActionInfoButtonOld]}>
        {actionData.buttons.map((button) => {
          const amount = table?.isStackBB ? PokerGameUtils.getFormattedGameBalance(evCashoutAmount ?? 0, bigBlind, table?.isStackBB, true, true) : convertNumberToCommasKLC(evCashoutAmount ?? 0, true, false, false)
          const acceptAmount = isAcceptReject && EV_KEYS.accept.includes(button) && evCashoutAmount ? ` (${amount})` : ''
          return (
            <InteractiveActionButton
              key={button}
              onPress={() => onPress(button, actionData.id)}
              isAof={EV_KEYS.aof.includes(button)}
              imageSource={getImage(InteractiveButtonsConfigOld[button].image as string)}
              action={InteractiveButtonsConfigOld[button].name + acceptAmount}
            />
          )
        })}
      </CustomView>
      <CustomView style={styles.ActionInfoContainerOld}>
        {evCashoutAmount
          ? (
            <>
              <CustomImage contentFit={'contain'} style={styles.EvCommonBackground} source={getImage('ev_cashout_action_background')} />
              <CustomFastText style={styles.EvCashoutText}>EV CASHOUT</CustomFastText>
              <CustomView style={styles.EvCashoutInfoContainerOld}>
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
              <CustomImage contentFit={'contain'} style={styles.RitCommonBackgroundOld} source={getImage('image_rit_action_background')} />
              {actionData.lastAction
                ? (
                  <CustomFastText numberOfLines={1} style={styles.ActionTextOld}>
                    {InteractiveButtonsConfigOld[actionData.lastAction].name}
                  </CustomFastText>
                )
                : null}
            </>
          )}
      </CustomView>
    </Animated.View>
  )
})

const IRITButtonsConfig: InteractiveActionButtonData[] = [
  { id: 0, name: 'Once', action: 'Run it multiple times', icon: 'image_interactive_run_multiple' },
  { id: 1, name: 'Twice', action: 'Run it twice', icon: 'image_interactive_run_twice' },
  { id: 2, name: 'Twice⁺¹', action: 'Run it twice⁺¹', icon: 'image_interactive_run_twice_plus' }
]

const InteractiveButtonsConfig: InteractiveActionButtonData[] = [
  ...IRITButtonsConfig,
  { id: 3, name: 'Accept' },
  { id: 4, name: 'Reject', color: colors.palette.redAE3, shadowColor: colors.palette.red55 },
  { id: 5, name: 'Accept' },
  { id: 6, name: 'Reject', color: colors.palette.redAE3, shadowColor: colors.palette.red55 }
]

const TIMER_LOTTIE_FRAMERATE = 3
const TIMER_LOTTIE_FRAMES = 60
const TIMER_LOTTIE_SPEED = TIMER_LOTTIE_FRAMES / TIMER_LOTTIE_FRAMERATE

const InteractiveButtonComponent = observer((props: InteractiveActionButtonProps): JSX.Element => {
  const { actionData, bigBlind, onPress, onHide, table } = props

  const actionContainerPosition = useSharedValue(HIDE_ACTION_POSITION, true)

  const actionButtonPositionStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: actionContainerPosition.value }]
  }))

  const interactiveTimerLottieRef = useRef<CustomLottieViewRef>(null)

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
    animateTiming(actionContainerPosition, SHOW_ACTION_POSITION, { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION }, (finished: boolean) => {
      if (finished) {
        actionContainerPosition.value = SHOW_ACTION_POSITION
      }
    })
  }, [])

  const onAnimationLoaded = (): void => {
    interactiveTimerLottieRef.current?.play(undefined, undefined, TIMER_LOTTIE_SPEED / actionData.duration)
  }

  const areLessButtons = actionData.buttons.length < 3
  const isAcceptReject = actionData.buttons.length < 3 && !actionData.buttons.some(button => [1, 2].includes(+button))
  const evCashoutAmount = actionData.evCashoutDetails?.evCashoutAmount

  return (
    <Animated.View style={[styles.Container, actionButtonPositionStyle]}>
      <CustomView style={styles.ActionInfoContainer}>
        <CustomImage contentFit={'contain'} style={styles.RitCommonBackground} source={getImage('image_interactive_background')} />
        <CustomView style={styles.ActionContainer}>
          <CustomImage
            source={getImage(evCashoutAmount ? 'ev_cashout' : IRITButtonsConfig[actionData.lastAction ?? 0].icon as string)}
            style={evCashoutAmount ? styles.EVIcon : styles.ActionIcon}
            contentFit={'contain'}
          />
          <CustomFastText numberOfLines={1} style={styles.ActionText}>
            {evCashoutAmount ? 'EV Cashout' : `${InteractiveButtonsConfig[actionData.lastAction ?? 0].action}?`}
          </CustomFastText>
        </CustomView>
      </CustomView>
      <CustomView style={[
        styles.ButtonContainer,
        areLessButtons && styles.ActionLessButtons,
        isAcceptReject && styles.ActionInfoButton,
        evCashoutAmount ? styles.EvActionInfoButton : {}
      ]}>
        {actionData.buttons.map((button) => {
          const amount = table?.isStackBB ? PokerGameUtils.getFormattedGameBalance(evCashoutAmount ?? 0, bigBlind, table?.isStackBB, true, true) : convertNumberToCommasKLC(evCashoutAmount ?? 0, true, false, false)
          const acceptAmount = areLessButtons && EV_KEYS.accept.includes(button) && evCashoutAmount ? ` (${amount})` : ''
          return (
            <InteractiveActionButton
              key={button}
              onPress={() => onPress(button, actionData.id)}
              isAof={false}
              isNew={true}
              shadowColor={InteractiveButtonsConfig[button].shadowColor}
              color={InteractiveButtonsConfig[button].color}
              action={InteractiveButtonsConfig[button].name + acceptAmount}
            />
          )
        })}
        {evCashoutAmount
          ? <CustomView style={styles.EvCashoutInfoContainer}>
            <CustomFastText style={styles.EvCashoutPot}>Pot:</CustomFastText>
            <CustomFastText style={[styles.EvCashoutPot, styles.EvCashoutPotAmount]}>
              {table?.isStackBB
                ? PokerGameUtils.getFormattedGameBalance(actionData.evCashoutDetails?.evCashoutPot ?? 0, bigBlind, table.isStackBB, true, true)
                : convertNumberToCommasKLC(actionData.evCashoutDetails?.evCashoutPot ?? 0, true, false, false)
              }
            </CustomFastText>
          </CustomView>
          : null}
      </CustomView>
      <CustomLottieView
        ref={interactiveTimerLottieRef}
        onAnimationLoaded={onAnimationLoaded}
        onAnimationFinish={hide}
        source={Lotties.InteractiveTimer}
        style={styles.InteractiveTimer}
        loop={false}
        autoPlay={false}
      />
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

  if (store.AppStaticConfigStore?.newEvIRitConfig?.isNewEvIRitUiEnabled) {
    return (
      <InteractiveButtonComponent
        actionData={actionData}
        onPress={handlePress}
        onHide={hide}
        table={table}
        bigBlind={table.c?.gameState?.gameBigBlind ?? 1}
      />
    )
  }

  return (
    <InteractiveButtonComponentOld
      actionData={actionData}
      onPress={handlePress}
      onHide={hide}
      table={table}
      bigBlind={table.c?.gameState?.gameBigBlind ?? 1}
    />
  )
})

PokerModalInteractiveAction.displayName = 'PokerModalInteractiveAction'
