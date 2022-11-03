import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, View } from 'react-native'

import { Button, CustomImage, CustomTouchableOpacity } from '@components'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { AudioPlayer, images, SoundType } from '@utils'
import { LOBBY_ID } from '@constants'
import { config } from '@config'
import { Sentry } from '@services'

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const gameState = table?.c?.gameState || {}
    const opacity = useRef(new Animated.Value(0)).current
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
      Animated.timing(opacity, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true
      }).start()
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

      Animated.timing(opacity, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true
      }).start()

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
          buttons: [{ label: 'Okay', handler: fold }, { label: 'Cancel', handler: hideCommonModal }]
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
      <Animated.View ref={actionsContainerRef} style={[styles.AofContainer, { opacity }]}>
        <CustomTouchableOpacity activeOpacity={1} style={styles.AofSubContainer} onPress={onFoldPress} onPressIn={onPressInFold} onPressOut={onPressOutFold}>
          <CustomImage
            ref={aofFoldButtonRef}
            resizeMode={'contain'}
            source={images['image_aof_fold_button']}
            style={[styles.ButtonCommonAof, styles.ButtonAofFold]}
          />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity activeOpacity={1} style={styles.AofSubContainer} onPress={onAllIn} onPressIn={onPressInAllin} onPressOut={onPressOutAllin}>
          <CustomImage
            ref={aofAllinButtonRef}
            resizeMode={'contain'}
            source={images['image_aof_allin_button']}
            style={[styles.ButtonCommonAof, styles.ButtonAofAllin]}
          />
        </CustomTouchableOpacity>
      </Animated.View>
    )

    if (table?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      return <AoFActionButtons />
    }

    return (
      <>
        <PokerModalCommon ref={commonModalRef} />
        <Animated.View ref={actionsContainerRef} style={[styles.Container, { opacity }]}>
          {actionData?.fold ? (
            <Button
              title={'Fold'}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonFold}
              titleStyle={styles.TableButtonTitle}
              onPress={onFoldPress}
            />
          ) : null}
          {actionData?.callAmount ? (
            <Button
              title={`Call ${store.PokerTables.getFormattedBalance(
                actionData.callAmount,
                gameState?.gameBigBlind,
                gameState?.isTourney,
              )}`}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonCall}
              titleStyle={styles.TableButtonTitle}
              onPress={onCallPress}
            />
          ) : null}
          {actionData?.check ? (
            <Button
              title={'Check'}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonCall}
              titleStyle={styles.TableButtonTitle}
              onPress={onCheckPress}
            />
          ) : null}
          {actionData?.allIn ? (
            <Button
              title={'All In'}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonCall}
              titleStyle={styles.TableButtonTitle}
              onPress={onAllIn}
            />
          ) : null}

          {actionData?.raise ? (
            <Button
              title={'Raise'}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonRaise}
              titleStyle={styles.TableButtonTitle}
              onPress={onRaisePress}
            />
          ) : null}
        </Animated.View>
      </>
    )
  }),
  () => true)
