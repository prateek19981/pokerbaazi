import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { AudioPlayer, images, SoundType } from '@utils'
import { LOBBY_ID } from '@constants'
import { config } from '@config'
import { Sentry } from '@services'
import { ActionButton, ActionButtonAof } from './components'
import { colors } from '@theme'

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const gameState = table?.c?.gameState || {}
    const [actionData, setActionData] = useState<any>(null)
    const actionsContainerRef = useRef<View>(null)
    const commonModalRef = useRef(null)
    const aofAllinButtonRef = useRef(null)
    const aofFoldButtonRef = useRef(null)
    const [reload, forceReload] = useState<boolean>(false)

    const updateCallAmountText = () => forceReload(!reload)

    const setData = useRef(userActions => setActionData(userActions)).current

    const hide = useRef(() => {
      commonModalRef.current?.hide()
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative' } })
    }).current

    const show = useRef((data) => {
      commonModalRef.current?.hide()
      data && setData(data)
      if (table?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        aofAllinButtonRef?.current?.setNativeProps({ source: images['image_aof_allin_button'] })
        aofFoldButtonRef?.current?.setNativeProps({ source: images['image_aof_fold_button'] })
      }
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData, updateCallAmountText }))

    const play = useCallback(async (sound: SoundType, force = false) => {
      try {
        if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
          await AudioPlayer.playSound(sound, force)
        }
      } catch (err) {
        Sentry.log(`Cannot play sound: ${JSON.stringify({ err })}`)
      }
    }, [table])

    const fold = async () => {
      commonModalRef.current?.hide()
      hide()
      await table.c.gameFoldAction(7)
    }

    const hideCommonModal = () => {
      commonModalRef.current?.hide()
    }

    const onFoldPress = async () => {
      if (table?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        play('buttonPressAof').then(() => {})
      }
      if (actionData?.check) {
        commonModalRef.current?.show({
          message: translate('pokerTable.cardFoldingInfoMessage'),
          buttons: [
            { label: 'Fold Hand', handler: fold, customStyle: { backgroundColor: colors.palette.redAE3 } },
            { label: 'Cancel', handler: hideCommonModal }
          ]
        })
        return
      }
      fold()
    }

    const onCallPress = async () => {
      hide()
      await table.c.gameCallAction()
    }

    const onCheckPress = async () => {
      hide()
      await table.c.gameCheckAction()
    }

    const onAllIn = async () => {
      if (table?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        play('buttonPressAof').then(() => {})
      }
      hide()
      await table.c.gameAllInAction()
    }

    const onPressInOut = useRef((type: "ALL-IN" | "FOLD", isPressed) => {
      if (type === "ALL-IN") {
        aofAllinButtonRef?.current?.setNativeProps({ source: isPressed ? images['image_aof_allin_button_pressed'] : images['image_aof_allin_button'] })
      } else {
        aofFoldButtonRef?.current?.setNativeProps({ source: isPressed ? images['image_aof_fold_button_pressed'] : images['image_aof_fold_button'] })
      }
    }).current
    const onPressInAllin = useRef(() => { onPressInOut("ALL-IN", true) }).current
    const onPressOutAllin = useRef(() => { onPressInOut("ALL-IN", false) }).current
    const onPressInFold = useRef(() => { onPressInOut("FOLD", true) }).current
    const onPressOutFold = useRef(() => { onPressInOut("FOLD", false) }).current

    const AoFActionButtons = () => (
      <View ref={actionsContainerRef} style={styles.AofContainer}>
        <ActionButtonAof
          customRef={aofFoldButtonRef}
          onPress={onFoldPress}
          onPressIn={onPressInFold}
          onPressOut={onPressOutFold}
          imageSource={images['image_aof_fold_button']}
          customStyle={styles.ButtonAofFold}
        />
        <ActionButtonAof
          customRef={aofAllinButtonRef}
          onPress={onAllIn}
          onPressIn={onPressInAllin}
          onPressOut={onPressOutAllin}
          imageSource={images['image_aof_allin_button']}
          customStyle={styles.ButtonAofAllin}
        />
      </View>
    )

    if (table?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      return <AoFActionButtons />
    }

    return (
      <>
        <PokerModalCommon ref={commonModalRef} />
        <View testID='game-table-action-buttons-container' ref={actionsContainerRef} style={styles.Container}>
          {actionData?.fold ? (
            <ActionButton title={'Fold'} onPress={onFoldPress} customStyle={styles.ButtonFold} />
          ) : null}
          {actionData?.callAmount ? (
            <ActionButton onPress={onCallPress} customStyle={styles.ButtonCall} title={`Call ${store.PokerTables.getFormattedBalance(actionData.callAmount, gameState?.gameBigBlind, gameState?.isTourney)}`} />
          ) : null}
          {actionData?.check ? (
            <ActionButton title={'Check'} onPress={onCheckPress} customStyle={styles.ButtonCall} />
          ) : null}
          {actionData?.allIn ? (
            <ActionButton title={'All In'} onPress={onAllIn} customStyle={styles.ButtonCall} />
          ) : null}
          {actionData?.raise ? (
            <ActionButton title={'Raise'} onPress={onRaisePress} customStyle={styles.ButtonRaise} />
          ) : null}
        </View>
      </>
    )
  }),
  () => true)
