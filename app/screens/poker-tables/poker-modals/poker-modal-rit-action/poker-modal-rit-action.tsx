import React, { JSX, forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { styles } from './poker-modal-rit-action.styles'
import { RitActionButton } from './components/rit-action-button'
import { animateTiming, getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import {
  HIDE_ACTION_POSITION,
  SHOW_ACTION_POSITION
} from '../constants'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import { RitTimer } from './components/rit-timer'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { getImage } from '@assets'

import {
  RitActionData,
  RitActionButtonData,
  RitActionButtonProps,
  RitActionProps,
  RitActionRef,
  RitTimerRefProps
} from './poker-modal-rit-action.props'
import { useStores } from '@models'

const InitialActionData: RitActionData = {
  visible: false,
  duration: 10,
  buttons: [],
  lastAction: 0
}

const RitButtonsConfig: RitActionButtonData[] = [
  { name: 'Run It Once', image: 'image_run_it_once' },
  { name: 'Run It Twice', image: 'image_run_it_twice' },
  { name: 'Run It Twice⁺¹', image: 'image_run_it_thrice' },
  { name: 'Accept', image: 'image_rit_accept' },
  { name: 'Reject', image: 'image_rit_reject' }
]

const RitButtonComponent = (props: RitActionButtonProps): JSX.Element => {
  const { actionData, onPress, onHide } = props

  const actionContainerPosition = useSharedValue(HIDE_ACTION_POSITION, true)

  const actionButtonPositionStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: actionContainerPosition.value }]
  }))

  const ritTimeRef = useRef<RitTimerRefProps>(null)

  const hide = (): void => {
    animateTiming(
      actionContainerPosition,
      HIDE_ACTION_POSITION,
      { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION },
      (finished: boolean) => {
        if (finished) {
          onHide()
        }
      }
    )
  }

  useEffect(() => {
    ritTimeRef?.current?.start(actionData.duration, hide)
    actionContainerPosition.value = HIDE_ACTION_POSITION
    animateTiming(actionContainerPosition, SHOW_ACTION_POSITION, { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION })
  }, [])

  const isAcceptReject = actionData.buttons.length < 3
  return (
    <Animated.View style={[styles.Container, actionButtonPositionStyle]}>
      <RitTimer ref={ritTimeRef} />
      <CustomView style={[styles.ButtonContainer, isAcceptReject && styles.ActionInfoButton]}>
        {actionData.buttons.map(button => (
          <RitActionButton
            key={button}
            onPress={() => onPress(button, isAcceptReject)}
            imageSource={getImage(RitButtonsConfig[button].image)}
          />
        ))}
      </CustomView>
      <CustomView style={styles.ActionInfoContainer}>
        {actionData.lastAction ? <CustomFastText numberOfLines={1} style={styles.ActionText}>{RitButtonsConfig[actionData.lastAction].name} ?</CustomFastText> : null}
        <CustomImage contentFit={'contain'} style={styles.RitCommonBackground} source={getImage('image_rit_action_background')} />
      </CustomView>
    </Animated.View>
  )
}

export const PokerModalRitAction = forwardRef((props: RitActionProps, ref: Ref<RitActionRef>) => {
  const store = useStores()
  const { table } = props

  const [actionData, setActionData] = useState<RitActionData>(InitialActionData)

  const hide = (): void => {
    if (actionData.visible) {
      setActionData(InitialActionData)
    }
  }

  const handlePress = (id: number, isAcceptReject = false): void => {
    table.c?.interactiveRitActionRequest(id)
    const gameState = table?.c?.gameState
    const eventName = isAcceptReject ? TRACK_EVENTS.IRIT_AGREEMENT_BUTTON_CLICKED : TRACK_EVENTS.IRIT_ACTION_CLICKED
    const eventParams = isAcceptReject ? { agreement: id == 3 ? 'Yes' : 'No' } : { action: RitButtonsConfig[id]?.name }
    trackEventCleverTap(eventName, store.AuthStore, {
      table_id: table.id,
      game_type: gameState?.gameType,
      list_type: getGameListType(gameState),
      big_blind: gameState?.gameBigBlind,
      max_players: gameState?.gameNumberOfSeats,
      active_players: gameState?.userSeats?.length || 0,
      ...eventParams
    })
    hide()
  }

  const show = (buttons: number[], duration: number, lastAction: number): void => {
    setActionData({ visible: true, buttons, duration, lastAction })
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!actionData.visible) return null

  return (
    <RitButtonComponent
      actionData={actionData}
      onPress={handlePress}
      onHide={hide}
    />
  )
})

PokerModalRitAction.displayName = 'PokerModalRitAction'
