import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CheckboxButtonGlow, CustomImage, CustomPressable } from '@components'
import { useStores } from '@models'
import { AudioPlayer, images, SoundType } from '@utils'
import { config } from '@config'
import { Sentry } from '@services'

import { ACTION_ID } from '../../../../services/connector-sfs/constants'
import { ActionButton } from '../poker-modal-player-action/components'

import { PokerModalPlayerAdvanceActionProps } from './poker-modal-player-advance-action.props'
import { styles } from './poker-modal-player-advance-action.styles'

const ADVANCE_OPTIONS = {
  FOLD: { key: 1, title: 'Fold', amount: 0, isSelected: false },
  FOLD_ANY: { key: 2, title: 'F/C', amount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 4, title: 'C/F', amount: 0, isSelected: false }, // Is this entry used ??
  CALL: { key: 5, title: 'Call', amount: 0, isSelected: false },
  CALL_ANY: { key: 6, title: 'Call Any', amount: 0, isSelected: false },
  ALL_IN: { key: 0, title: 'All In', amount: 0, isSelected: false },
}

const NEW_SERVER_ADVANCE_OPTIONS = {
  FOLD: { key: 7, title: 'Fold', amount: 0, isSelected: false },
  FOLD_ANY: { key: 8, title: 'F/C', amount: 0, isSelected: false },
  // FOLD_ANY:{ key: 10, title: 'F/C', amount: 0, isSelected: false },
  CHECK: { key: 3, title: 'Check', amount: 0, isSelected: false },
  CHECK_AND_FOLD: { key: 8, title: 'C/F', amount: 0, isSelected: false },
  CALL: { key: 4, title: 'Call', amount: 0, isSelected: false },
  CALL_ANY: { key: 9, title: 'Call Any', amount: 0, isSelected: false },
  ALL_IN: { key: 6, title: 'All In', amount: 0, isSelected: false },
}

export const PokerModalPlayerAdvanceAction: React.FunctionComponent<PokerModalPlayerAdvanceActionProps> = memo(forwardRef((props, ref) => {
  const { table } = props
  const store = useStores()
  const gameState = table?.c?.gameState || {} as any
  const containerRef = useRef(null)
  const advanceOptions = useRef(table.newGameEngine ? NEW_SERVER_ADVANCE_OPTIONS : ADVANCE_OPTIONS).current
  const isVisible = useRef(false)
  const isZoomButtonVisible = useRef(false)
  const [buttonsData, setButtonsData] = useState([])
  const [selectedKey, setSelectedKey] = useState(-1)
  const [zoomGameActions, setZoomGameActions] = useState([])

  const play = useCallback(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Sentry.log(`Cannot play sound: ${JSON.stringify({ err })}`)
    }
  }, [table])

  const hideAdvanceButton = useCallback((show: boolean) => {
    if (isZoomButtonVisible.current !== show) {
      isZoomButtonVisible.current = show
      if (!isZoomButtonVisible.current) {
        setZoomGameActions([])
      }
    }
  }, [])

  const hideZoomAction = useRef(() => { hideAdvanceButton(false) }).current

  const start = useCallback((show: boolean) => {
    if (isVisible.current !== show) {
      isVisible.current = show
      if (isVisible.current) {
        containerRef.current && containerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto' })
      }

      hideZoomAction()

      if (!isVisible.current) {
        containerRef.current && containerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none' })
        setButtonsData([])
        setSelectedKey(-1)
      }
    }
  }, [])

  const advanceActionRequest = useCallback(action => {
    const requestedKey = action.key === selectedKey ? -1 : action.key
    setSelectedKey(requestedKey)
    table.c.setUserAdvanceAction(requestedKey, action.amount)
  }, [selectedKey])

  const onAofAllinPress = useCallback(() => {
    play('buttonPressAof').then(() => {})
    advanceActionRequest(advanceOptions.ALL_IN)
  }, [selectedKey])

  const onAofFoldPress = useCallback(() => {
    play('buttonPressAof').then(() => {})
    advanceActionRequest(advanceOptions.FOLD)
  }, [selectedKey])

  const setData = useRef(actionData => {
    const { advanceBet, userTurnOptions = {}, selectedAdvanceAction = null } = actionData
    const buttons = []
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
        hideZoomAction()
      }
      buttons.push(advanceOptions.CALL_ANY)
    }
    if (selectedAdvanceAction) {
      setSelectedKey(selectedAdvanceAction)
    }
    setButtonsData(buttons)
  }).current

  const show = useRef((data: any) => {
    setData(data)
    start(true)
  }).current

  const hide = useRef(() => { start(false) }).current

  const reset = useCallback(() => {
    const actionIds = table?.newGameEngine ? [-1, 8] : [-1, 2]
    if (!(actionIds.includes(selectedKey))) { // Resetting selection of advance checkbox after every round unless F/C is selected
      setSelectedKey(-1)
    }
    hideZoomAction()
  }, [selectedKey])

  const showZoomGameActions = useRef((data) => {
    const { actionIdList } = data
    setZoomGameActions(actionIdList)
    hideAdvanceButton(true)
  }).current

  const onFastFoldPress = () => {
    table.c.gameFoldAction(1)
  }

  useImperativeHandle(ref, () => ({ show, hide, reset, showZoomGameActions, hideZoomAction }))

  const AoFAdvanceActionButtons = () => (
    <View ref={containerRef} style={styles.AofContainer}>
      <CustomPressable animated={false} style={styles.AofSubContainer} onPress={onAofFoldPress}>
        <CustomImage
          resizeMode={'contain'}
          source={selectedKey === advanceOptions.FOLD.key ? images['image_aof_fold_button_pressed'] : images['image_aof_fold_button']}
          style={[styles.ButtonCommonAof, styles.ButtonAofFold]}
        />
      </CustomPressable>
      <CustomPressable animated={false} style={styles.AofSubContainer} onPress={onAofAllinPress}>
        <CustomImage
          resizeMode={'contain'}
          source={selectedKey === advanceOptions.ALL_IN.key ? images['image_aof_allin_button_pressed'] : images['image_aof_allin_button']}
          style={[styles.ButtonCommonAof, styles.ButtonAofAllin]}
        />
      </CustomPressable>
    </View>
  )

  const getCheckboxTitle = (title, amount) => {
    const amountText = amount
      ? ` ${store.PokerTables.getFormattedBalance(amount, gameState?.gameBigBlind, gameState?.isTourney)}`
      : ''
    return `${title}${amountText}`
  }

  if (!buttonsData.length && !zoomGameActions?.includes(1)) return null
  if (table?.isTableAllInFold) {
    return <AoFAdvanceActionButtons />
  }

  return (
    <View ref={containerRef} style={styles.Container}>
      <View style={styles.ButtonContainer}>
        {zoomGameActions?.includes(1) ? (
          <ActionButton title={`Fast Fold`} onPress={onFastFoldPress} customStyle={styles.ButtonFastFold} />
        ) : null}
        {buttonsData.map((button) => (
          <CheckboxButtonGlow
            key={button.key}
            isChecked={button.key === selectedKey}
            title={getCheckboxTitle(button.title, button.amount)}
            onPress={() => advanceActionRequest(button)}
          />
        ))}
      </View>
    </View>
  )
}),
() => true)
