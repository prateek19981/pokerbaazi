import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, Text, View } from 'react-native'
import { styles } from './poker-modal-player-advance-action.styles'
import { PokerModalPlayerAdvanceActionProps } from './poker-modal-player-advance-action.props'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { CheckButtonGlow } from '@components'

const ADVANCE_OPTIONS = {
  FOLD: { key: 1, title: 'Fold', amount: 0, displayAmount: 0, isSelected: false },
  FOLD_ANY: { key: 2, title: 'F/C', amount: 0, displayAmount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, displayAmount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 4, title: 'C/F', amount: 0, displayAmount: 0, isSelected: false },
  CALL: { key: 5, title: 'Call', amount: 0, displayAmount: 0, isSelected: false },
  CALL_ANY: { key: 6, title: 'Call Any', amount: 0, displayAmount: 0, isSelected: false },
}

export const PokerModalPlayerAdvanceAction: React.FunctionComponent<PokerModalPlayerAdvanceActionProps> = memo(forwardRef((props, ref) => {
  const { table, onCloseModal, tableIndex } = props
  const store = useStores()
  const gameState = useGameState(tableIndex)
  const opacity = useRef(new Animated.Value(0)).current
  const containerRef = useRef(null)
  const advanceOptions = useRef(ADVANCE_OPTIONS).current
  const isVisible = useRef(false)
  const [buttonsData, setButtonsData] = useState([])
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

  const advanceActionRequest = useCallback(action => {
    const requestedkey = action.key === selectedKey ? -1 : action.key
    setSelectedKey(requestedkey)
    table.c.setUserAdvanceAction(requestedkey, action.amount)
  }, [selectedKey])

  const setData = useRef(actionData => {
    const { roundMaxBet, advanceBet, currentBetAmount } = actionData
    const buttons = [advanceOptions.FOLD_ANY]
    if (roundMaxBet === currentBetAmount) {
      // buttons.push(advanceOptions.CHECK_AND_FOLD)
      buttons.push(advanceOptions.CHECK)
    } else {
      // buttons.push(advanceOptions.FOLD)
    }
    if (advanceBet) {
      // console.log('advanceBet: ', advanceBet)
      // console.log('gameState.state?.gameBigBlind: ', gameState.state?.gameBigBlind)
      advanceOptions.CALL.amount = advanceBet
      advanceOptions.CALL.displayAmount = store.PokerTables.getFormattedBalance(advanceBet, gameState.state?.gameBigBlind)
      buttons.push(advanceOptions.CALL)
    }
    buttons.push(advanceOptions.CALL_ANY)
    setButtonsData(buttons)
  }).current

  const show = useRef((data) => {
    setData(data)
    start(true)
  }).current

  const hide = useRef(() => { start(false) }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!buttonsData.length) return null

  return (
    <View ref={containerRef} style={styles.Container}>
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        {buttonsData.map(button => (
          <CheckButtonGlow
            key={button.key}
            isChecked={button.key === selectedKey}
            title={button.title + `${button.displayAmount ? ' ' + button.displayAmount : ''}`}
            onPress={() => advanceActionRequest(button)} />
        ))}
      </Animated.View>
    </View>
  )
}),
() => true)
