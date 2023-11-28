import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { animateTiming, AudioPlayer, getFormattedBalance, images, SoundType } from '@utils'
import { LOBBY_ID } from '@constants'
import { config } from '@config'
import { ErrorHandler, Logger } from '@services'
import { ActionButton, ActionButtonAof } from './components'
import { colors } from '@theme'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { HIDE_ACTION_POSITION, SHOW_ACTION_POSITION } from '../constants'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import { PokerGameUtils } from '../../poker-table-main/utils'

const initialActionData = {
  callAmount: null,
  fold: false,
  check: false,
  allIn: false,
  roundMaxBet: 0,
  totalPotAmount: 0,
  currentBetAmount: 0,
  raiseMax: 0,
  raiseMin: 0,
  isPotOpen: false,
  gameBigBlind: 0,
  userBalance: 0,
}

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const [actionData, setActionData] = useState<any>(initialActionData)
    const commonModalRef = useRef(null)
    const [reload, forceReload] = useState<boolean>(false)

    const actionContainerPosition = useSharedValue(HIDE_ACTION_POSITION, true)
    const isVisible = useRef<boolean>(false)

    const actionButtonPositionStyle = useAnimatedStyle(() => {
      return {
        transform: [{ translateY: actionContainerPosition.value }]
      }
    })

    const updateCallAmountText = () => forceReload(!reload)

    const setData = useRef(userActions => setActionData(userActions)).current

    const hide = useRef((animate = true) => {
      commonModalRef.current?.hide()
      if (isVisible.current) {
        animateTiming(actionContainerPosition, HIDE_ACTION_POSITION, animate && { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION })
        isVisible.current = false
        // setVisibleState(VISIBLE_STATE.HIDE)
      }
    }).current

    const show = useRef((data, animate = true) => {
      commonModalRef.current?.hide()
      data && setData(data)
      if (!isVisible.current) {
        actionContainerPosition.value = HIDE_ACTION_POSITION
        animateTiming(actionContainerPosition, SHOW_ACTION_POSITION, animate && { duration: DURATION_BLOCKS.PLAYER_ACTION_SHOW_HIDE_DURATION })
        isVisible.current = true
        // setVisibleState(animate ? VISIBLE_STATE.SHOW : VISIBLE_STATE.SHOW_NO_ANIM)
      }
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData, updateCallAmountText }))

    const play = useCallback(async (sound: SoundType, force = false) => {
      try {
        if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
          await AudioPlayer.playSound(sound, force)
        }
      } catch (err) {
        ErrorHandler.log(`Cannot play sound: ${JSON.stringify({ err })}`)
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

    const onAllInPress = async () => {
      hide()
      if (table?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        play('buttonPressAof').then(() => {})
        await table.c.gameAllInAction()
      } else {
        const betAmount = actionData.raiseMax - (table.newGameEngine ? 0 : actionData.currentBetAmount)
        Logger.log('onRaiseRequest', { betAmount })
        await table.c.gameRaiseAction(betAmount)
      }
    }

    if (table?.isTableAllInFold) {
      return (
        <Animated.View style={[styles.AofContainer, actionButtonPositionStyle]}>
          <ActionButtonAof
            onPress={onFoldPress}
            imageSource={images['image_aof_fold_button']}
            customStyle={styles.ButtonAofFold}
          />
          <ActionButtonAof
            onPress={onAllInPress}
            imageSource={images['image_aof_allin_button']}
            customStyle={styles.ButtonAofAllin}
          />
        </Animated.View>
      )
    }

    return (
      <>
        <Animated.View testID='game-table-action-buttons-container' style={[styles.Container, actionButtonPositionStyle]}>
          {actionData.fold ? (
            <ActionButton title={'Fold'} onPress={onFoldPress} customStyle={styles.ButtonFold} />
          ) : null}
          {actionData?.callAmount ? (
            <ActionButton onPress={onCallPress} customStyle={styles.ButtonCall} title={`Call ${PokerGameUtils.getFormattedGameBalance(actionData.callAmount, actionData?.gameBigBlind, table?.isStackBB)}`} />
          ) : null}
          {actionData.check ? (
            <ActionButton title={'Check'} onPress={onCheckPress} customStyle={styles.ButtonCall} />
          ) : null}
          {actionData.allIn || (actionData.raiseMax && actionData.raiseMax === actionData.raiseMin) ? (
            <ActionButton title={'All In'} onPress={onAllInPress} customStyle={styles.ButtonRaise} />
          ) : null}
          {actionData.raiseMax && (actionData.raiseMax !== actionData.raiseMin) ? (
            <ActionButton title={'Raise'} onPress={onRaisePress} customStyle={styles.ButtonRaise} />
          ) : null}
        </Animated.View>
        <PokerModalCommon ref={commonModalRef} />
      </>
    )
  }),
  () => true)
