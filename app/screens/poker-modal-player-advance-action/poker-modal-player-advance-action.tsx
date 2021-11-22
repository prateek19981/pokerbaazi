import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'

import { CheckboxButtonGlow } from '@components'
import { useStores } from '@models'

import { useGameState } from '../poker-table-main/poker-table-main-state'

import { PokerModalPlayerAdvanceActionProps } from './poker-modal-player-advance-action.props'
import { styles } from './poker-modal-player-advance-action.styles'

const ADVANCE_OPTIONS = {
  FOLD: { key: 1, title: 'Fold', amount: 0, isSelected: false },
  FOLD_ANY: { key: 2, title: 'F/C', amount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 4, title: 'C/F', amount: 0, isSelected: false }, // Is this entry used ??
  CALL: { key: 5, title: 'Call', amount: 0, isSelected: false },
  CALL_ANY: { key: 6, title: 'Call Any', amount: 0, isSelected: false },
}

const ZOOM_GAME_OPTIONS = {
    FOLD: { key: 7, title: 'Fold', amount: 0, isSelected: false },
    FOLD_ANY: { key: 10, title: 'F/C', amount: 0, isSelected: false },
    CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
    CHECK_AND_FOLD: { key: 8, title: 'C/F', amount: 0, isSelected: false },
    CALL: { key: 4, title: 'Call', amount: 0, isSelected: false },
    CALL_ANY: { key: 9, title: 'Call Any', amount: 0, isSelected: false },
}

const ZOOM_GAME_ADVANCE_OPTION = {
  2: { key: 2, title: "Fast Fold", amount: 0, isSelected: false }
}

export const PokerModalPlayerAdvanceAction: React.FunctionComponent<PokerModalPlayerAdvanceActionProps> = memo(forwardRef((props, ref) => {
  const { table } = props
  const store = useStores()
  const gameState = useGameState(table?.roomId)
  const opacity = useRef(new Animated.Value(0)).current
  const advanceButtonOpacity = useRef(new Animated.Value(0)).current
  const containerRef = useRef(null)
  const advanceOptions = useRef(table.newGameEngine? ZOOM_GAME_OPTIONS :ADVANCE_OPTIONS).current
  const isVisible = useRef(false)
  const [buttonsData, setButtonsData] = useState([])
  const [advanceButtons, setAdvanceButtons] = useState([])
  const [selectedKey, setSelectedKey] = useState(-1)

  const start = useCallback(
    (show: boolean) => {

      if (isVisible.current !== show) {
        isVisible.current = show
        if (isVisible.current) {
          containerRef.current && containerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto' })
        }
        Animated.timing(opacity, {
          toValue: isVisible.current ? 1 : 0,
          duration: 50,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          if (!isVisible.current) {
            containerRef.current && containerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none' })
            setButtonsData([])
            setSelectedKey(-1)
          }
        })
      }
    },
    [opacity],
  )

  const hideAdvanceButtons = useCallback(
    (show: boolean) => {
      if (isVisible.current !== show) {
        isVisible.current = show
        if (isVisible.current) {
          containerRef.current && containerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto' })
        }
        Animated.timing(advanceButtonOpacity, {
          toValue: isVisible.current ? 1 : 0,
          duration: 50,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          if (!isVisible.current) {
            containerRef.current && containerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none' })
            setAdvanceButtons([])
            setSelectedKey(-1)
          }
        })
      }
    },
    [opacity],
  )

  const advanceActionRequest = useCallback(action => {
    const requestedKey = action.key === selectedKey ? -1 : action.key
    setSelectedKey(requestedKey)
    table.c.setUserAdvanceAction(requestedKey, action.amount)
  }, [selectedKey])

  const setData = useRef(actionData => {
    const { advanceBet } = actionData
    const buttons = []
    if(table.c.roomProperties.gameType !== 'Zoom'){
      buttons.push(advanceOptions.FOLD_ANY)
    }
    if (advanceBet) {
      advanceOptions.CALL.amount = advanceBet
      buttons.push(advanceOptions.CALL)
    } else {
      buttons.push(advanceOptions.CHECK)
    }
    buttons.push(advanceOptions.CALL_ANY)
    setButtonsData(buttons)
  }).current

  const show = useRef((data) => {
    setData(data)
    start(true)
  }).current

  const setAdvancePlayerAction = useRef((actionData) => {
    const { actionIdList } = actionData
    if (actionIdList) {
      const buttons = []
      actionIdList.forEach((id) => {
        buttons.push(ZOOM_GAME_ADVANCE_OPTION[id])
      })
      setAdvanceButtons(buttons)
    }
  }).current

  const showZoomGameAdvanceActions = useRef((data) => {
    setAdvancePlayerAction(data)
    hideAdvanceButtons(true)
  }).current

  const hide = useRef(() => { start(false) }).current
  const hideAdvanceActions = useRef(() => { hideAdvanceButtons(false) }).current

  const reset = useCallback(() => {
    let actionIds = table.newGameEngine? [-1, 10]: [-1, 2]
    if (!(actionIds.includes(selectedKey))) { // Resetting selection of advance checkbox after every round unless F/C is selected
      setSelectedKey(-1)
    }
  }, [selectedKey])

  useImperativeHandle(ref, () => ({ show, hide, reset, showZoomGameAdvanceActions, hideAdvanceActions }))

  if (!buttonsData.length) return null

  return (
    <View ref={containerRef} style={styles.Container}>
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        {[...advanceButtons, ...buttonsData].map((button) => (
          <CheckboxButtonGlow
            key={button.key}
            isChecked={button.key === selectedKey}
            title={
              button.title +
              `${
                button.amount
                  ? ' ' +
                    store.PokerTables.getFormattedBalance(
                      button.amount,
                      gameState.state?.gameBigBlind,
                      gameState.state?.isTourney,
                    )
                  : ''
              }`
            }
            onPress={() => {
              advanceActionRequest(button)
            }}
          />
        ))}
      </Animated.View>
    </View>
  )
}),
() => true)
