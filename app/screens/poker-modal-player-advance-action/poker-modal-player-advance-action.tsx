import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-advance-action.styles'
import { PokerModalPlayerAdvanceActionProps } from './poker-modal-player-advance-action.props'
import { useStores } from '@models'
import { Button } from 'react-native-elements'
import { CheckButtonGlow } from '@components'

const ADVANCE_OPTIONS = {
  FOLD: { key: 1, title: 'Fold', amount: 0, isSelected: false },
  FOLD_ANY: { key: 2, title: 'Fold Any', amount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 4, title: 'C/F', amount: 0, isSelected: false },
  CALL: { key: 5, title: 'Call', amount: 0, isSelected: false },
  CALL_ANY: { key: 6, title: 'Call Any', amount: 0, isSelected: false },
}

export const PokerModalPlayerAdvanceAction: React.FunctionComponent<PokerModalPlayerAdvanceActionProps> = memo(
  forwardRef((props, ref) => {
    const { tableIndex, onCloseModal } = props
    const store = useStores()
    const table = store.PokerTableMain.openTablesCount > tableIndex && store.PokerTableMain.getTable(tableIndex)
    const opacity = useRef(new Animated.Value(0)).current
    const [isHidden, setIsHidden] = useState(false)
    const advanceOptions = useRef(ADVANCE_OPTIONS).current
    const [buttonsData, setButtonsData] = useState([])
    const [selectedKey, setSelectedKey] = useState(-1)

    const start = useCallback(
      (show: boolean) => {
        if (show) {
          setIsHidden(false)
        }
        Animated.timing(opacity, {
          toValue: show ? 1 : 0,
          duration: 50,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          if (!show) {
            setIsHidden(true)
            setButtonsData([])
            setSelectedKey(-1)
          }
        })
      },
      [opacity],
    )
    const show = useRef(() => {
      start(true)
    }).current

    const hide = useRef(() => {
      start(false)
    }).current

    const setData = useRef(actionData => {
      const { roundMaxBet, call, fold, advancedBetDetails, seatId, currentBetAmount } = actionData
      const buttons = [advanceOptions.FOLD_ANY]
      if (roundMaxBet === currentBetAmount) {
        buttons.push(advanceOptions.CHECK_AND_FOLD)
        buttons.push(advanceOptions.CHECK)
      } else {
        buttons.push(advanceOptions.FOLD)
      }
      if (advancedBetDetails && advancedBetDetails[store.AuthDetails.userId] > 0) {
        advanceOptions.CALL.amount = advancedBetDetails[store.AuthDetails.userId]
        buttons.push(advanceOptions.CALL)
      }
      buttons.push(advanceOptions.CALL_ANY)
      setButtonsData(buttons)
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const advanceActionRequest = useCallback(action => {
      const requestedkey = action.key === selectedKey ? -1 : action.key
      setSelectedKey(requestedkey)
      table.setUserAdvanceAction(requestedkey, action.amount)
    }, [selectedKey])

    if (!buttonsData.length) return null

    return (
      <View style={[styles.Container, isHidden && { display: 'none' }]}>
        <Animated.View style={[styles.ButtonContainer, { opacity }]}>
          {buttonsData.map(button => (
            <CheckButtonGlow
              key={button.key}
              isChecked={button.key === selectedKey}
              title={button.title + `${button.amount ? ' ' + button.amount : ''}`}
              onPress={() => advanceActionRequest(button)} />
          ))}
        </Animated.View>
      </View>
    )
  }),
)
