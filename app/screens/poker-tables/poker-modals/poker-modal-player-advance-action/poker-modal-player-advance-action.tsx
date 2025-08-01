import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CheckboxButtonGlow } from '@components'
import { PokerTableType } from '@models'
import { ACTION_ID } from '@services'
import { animateTiming } from '@utils'

import { PokerGameUtils } from '../../poker-table-main/utils'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'

import { ActionButton } from '../poker-modal-player-action/components'
import { HIDE_ACTION_POSITION, SHOW_ACTION_POSITION } from '../constants'

import { styles } from './poker-modal-player-advance-action.styles'

interface IAdvanceOption {
  key: number
  title: string
  amount: number
  isSelected: boolean
}

export interface IAdvanceOptions {
  [key: string]: IAdvanceOption
}

export interface PokerModalPlayerAdvanceActionProps {
  ref: Ref<{ show: (arg1) => void; hide: () => void }>
  table: PokerTableType
  onCloseModal: () => void
}

const ADVANCE_OPTIONS: IAdvanceOptions = {
  FOLD: { key: 1, title: 'Fold', amount: 0, isSelected: false },
  FOLD_ANY: { key: 2, title: 'F/C', amount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 4, title: 'C/F', amount: 0, isSelected: false }, // Is this entry used ??
  CALL: { key: 5, title: 'Call', amount: 0, isSelected: false },
  CALL_ANY: { key: 6, title: 'Call Any', amount: 0, isSelected: false },
  ALL_IN: { key: 0, title: 'All In', amount: 0, isSelected: false }
}

const NEW_SERVER_ADVANCE_OPTIONS: IAdvanceOptions = {
  FOLD: { key: 7, title: 'Fold', amount: 0, isSelected: false },
  FOLD_ANY: { key: 8, title: 'F/C', amount: 0, isSelected: false },
  // FOLD_ANY:{ key: 10, title: 'F/C', amount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 8, title: 'C/F', amount: 0, isSelected: false },
  CALL: { key: 4, title: 'Call', amount: 0, isSelected: false },
  CALL_ANY: { key: 9, title: 'Call Any', amount: 0, isSelected: false },
  ALL_IN: { key: 6, title: 'All In', amount: 0, isSelected: false }
}

interface IAoFAdvanceActionButtonsProps {
  selectedKey: any
  actionButtonPositionStyle: StyleProp<ViewStyle>
  advanceActionRequest: (action: IAdvanceOption) => void
}

const AoFAdvanceActionButtons = memo((props: IAoFAdvanceActionButtonsProps) => {

  const { selectedKey, advanceActionRequest, actionButtonPositionStyle } = props

  return (
    <Reanimated.View style={[styles.Container, actionButtonPositionStyle]}>
      <View style={styles.AOFButtonContainer}>
        <CheckboxButtonGlow
          isChecked={NEW_SERVER_ADVANCE_OPTIONS.FOLD.key === selectedKey}
          title={NEW_SERVER_ADVANCE_OPTIONS.FOLD.title}
          onPress={() => advanceActionRequest(NEW_SERVER_ADVANCE_OPTIONS.FOLD)}
          containerStyle={styles.AOFCheckbox}
        />
      </View>
      <View style={styles.AOFButtonContainer}>
        <CheckboxButtonGlow
          isChecked={NEW_SERVER_ADVANCE_OPTIONS.ALL_IN.key === selectedKey}
          title={NEW_SERVER_ADVANCE_OPTIONS.ALL_IN.title}
          onPress={() => advanceActionRequest(NEW_SERVER_ADVANCE_OPTIONS.ALL_IN)}
          containerStyle={styles.AOFCheckbox}
        />
      </View>
    </Reanimated.View>
  )
})

export const PokerModalPlayerAdvanceAction: React.FunctionComponent<PokerModalPlayerAdvanceActionProps> = memo(forwardRef((props, ref) => {
  const { table } = props

  const advanceOptions = useRef(table.newGameEngine ? NEW_SERVER_ADVANCE_OPTIONS : ADVANCE_OPTIONS).current
  const [buttonsData, setButtonsData] = useState<IAdvanceOption[]>([])
  const [selectedKey, setSelectedKey] = useState(-1)
  const [zoomGameActions, setZoomGameActions] = useState<number[]>([])
  const [reload, forceReload] = useState<boolean>(false)

  const actionContainerPosition = useSharedValue(HIDE_ACTION_POSITION, true)
  // const [isVisible, setIsVisible] = useState<boolean>(false)
  const isVisible = useRef<boolean>(false)
  const prevAdvancedCallAmount = useRef<number | null>(null)

  const actionButtonPositionStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: actionContainerPosition.value }]
  }))

  const hideZoomAction = useRef(() => {
    setZoomGameActions([])
  }).current

  const advanceActionRequest = useCallback((action: IAdvanceOption) => {
    const requestedKey = action.key === selectedKey ? -1 : action.key
    setSelectedKey(requestedKey)
    table.c.setUserAdvanceAction(requestedKey, action.amount)
    if (action.key  === ACTION_ID.Call) {
      prevAdvancedCallAmount.current = action.amount
    }
  }, [selectedKey])

  // Clears the earlier agreed Advance "Auto-Call" Action if the bet was increased during the active hand.
  const validateAction = useRef((advanceBet: number) => {
    setSelectedKey((selectedKey: number) => {
      if (selectedKey === ACTION_ID.Call && prevAdvancedCallAmount.current != advanceBet) {
        return -1
      }
      return selectedKey
    })
  }).current

  const setData = useRef(actionData => {
    const { advanceBet, userTurnOptions = {}, selectedAdvanceAction = null } = actionData
    const buttons: IAdvanceOption[] = []
    if (table?.isTableAllInFold) {
      const userAdvanceOptions = Object.keys(userTurnOptions)
      if (userAdvanceOptions.includes(ACTION_ID.Fold.toString())) {
        buttons.push(advanceOptions.FOLD)
      }
      if (userAdvanceOptions.includes(ACTION_ID.AllIn.toString())) {
        buttons.push(advanceOptions.ALL_IN)
      }
    }
    else {
      if (!table?.isZoom) {
        buttons.push(advanceOptions.CHECK_AND_FOLD)
      }
      if (advanceBet) {
        advanceOptions.CALL.amount = advanceBet
        buttons.push(advanceOptions.CALL)
      } else {
        buttons.push(advanceOptions.CHECK)
        // Hiding Fast Fold when advance bet is zero
        setZoomGameActions([])
      }
      buttons.push(advanceOptions.CALL_ANY)
    }
    if (selectedAdvanceAction) {
      setSelectedKey(selectedAdvanceAction)
    }
    setButtonsData(buttons)
    validateAction(advanceBet)
  }).current

  const show = useRef((data) => {
    setData(data)
    hideZoomAction()
    if (!isVisible.current) {
      actionContainerPosition.value = HIDE_ACTION_POSITION
      // setIsVisible(true)
      animateTiming(actionContainerPosition, SHOW_ACTION_POSITION, { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION, delay: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DELAY })
      isVisible.current = true
    } else {
      actionContainerPosition.value = SHOW_ACTION_POSITION
    }
  }).current

  const hide = useRef(() => {
    if (isVisible.current) {
      animateTiming(actionContainerPosition, HIDE_ACTION_POSITION, { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION })
      // setIsVisible(false)
      isVisible.current = false
    }
    setZoomGameActions([])
    setButtonsData([])
    setSelectedKey(-1)
  }).current

  const reset = useCallback(() => {
    setSelectedKey(-1)
    setZoomGameActions([])
  }, [selectedKey])

  const showZoomGameActions = useRef((data) => {
    const { actionIdList } = data
    setZoomGameActions(actionIdList)
  }).current

  const onFastFoldPress = useRef(() => {
    table.c.gameFoldAction(1)
  }).current

  const updateCallAmountText = () => forceReload(!reload)

  useImperativeHandle(ref, () => ({ show, hide, reset, showZoomGameActions, hideZoomAction, updateCallAmountText }))

  const getCheckboxTitle = useCallback((title, amount) => {
    const gameState = table?.c?.gameState || {} as any
    const amountText = amount
      ? ` ${PokerGameUtils.getFormattedGameBalance(amount, gameState?.gameBigBlind, table?.isStackBB)}`
      : ''
    return `${title}${amountText}`
  }, [table?.isStackBB])

  if (!buttonsData.length && !zoomGameActions?.includes(1)) {
    return null
  }

  if (table?.isTableAllInFold) {
    return <AoFAdvanceActionButtons selectedKey={selectedKey} actionButtonPositionStyle={actionButtonPositionStyle} advanceActionRequest={advanceActionRequest} />
  }

  return (
    <Reanimated.View style={[styles.Container, actionButtonPositionStyle]}>
      <View style={styles.ButtonContainer}>
        {zoomGameActions?.includes(1)
          ? (
            <ActionButton title={'Fast Fold'} onPress={onFastFoldPress} customStyle={styles.ButtonFastFold} />
          )
          : null}
        {buttonsData.map((button) => (
          <CheckboxButtonGlow
            key={button.key}
            isChecked={button.key === selectedKey}
            title={getCheckboxTitle(button.title, button.amount)}
            onPress={() => advanceActionRequest(button)}
          />
        ))}
      </View>
    </Reanimated.View>
  )
}),
() => true)

PokerModalPlayerAdvanceAction.displayName = 'PokerModalPlayerAdvanceAction'
