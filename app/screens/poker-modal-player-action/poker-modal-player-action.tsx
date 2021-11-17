import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { Button } from '@components'
import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { translate } from '@translate'
import { Sentry } from '@services'

const ACTION_ID = {
  "FAST_FOLD": 1
}

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const gameState = useGameState(table?.roomId)
    const opacity = useRef(new Animated.Value(0)).current
    const [actionData, setActionData] = useState<any>(null)
    const [zoomGameActions, setZoomGameActions] = useState<any>(null)
    const actionsContainerRef = useRef<View>(null)
    const commonModalRef = useRef(null)

    const setData = useRef(userActions => setActionData(userActions)).current
    const zoomGamePlayerActions = useRef(actions => setZoomGameActions(actions)).current

    const hide = useRef(() => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-action, method: hide, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()
      Animated.timing(opacity, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true
      }).start()
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative' } })
    }).current

    const show = useRef((data) => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-action, method: show, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()
      data && setData(data)
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true
      }).start()

    }).current

    const showZoomGameActions = useRef((data) => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-action, method: show, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()
      data && zoomGamePlayerActions(data)
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true
      }).start()

    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData, showZoomGameActions }))

    const fold = async () => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-action, method: fold, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()
      hide()
      await table.c.gameFoldAction()
    }

    const hideCommonModal = () => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-action, method: hideCommonModal, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()
    }

    const onFoldPress = async () => {
      if (actionData?.check) {
        if (!commonModalRef?.current) {
          Sentry.log(`Screen: poker-modal-player-action, method: onFoldPress, ref: commonModalRef, refValue: ${commonModalRef}`)
        }
        commonModalRef.current && commonModalRef.current.show({
          message: translate('pokerTable.cardFoldingInfoMessage'),
          buttons: [{ label: 'Okay', handler: fold }, { label: 'Cancel', handler: hideCommonModal }]
        })
        return
      }
      fold()
    }

    const onFastFoldPress = () => {
      table.c.gameFastFoldAction()
    }

    const onCallPress = async () => {
      hide()
      await table.c.gameCallAction()
    }

    const onCheckPress = async () => {
      hide()
      await table.c.gameCheckAction()
    }

    return (
      <>
        <PokerModalCommon ref={commonModalRef} />
        <Animated.View ref={actionsContainerRef} style={[styles.Container, { opacity }]}>
          {actionData?.fold && !zoomGameActions?.length ? (
            <Button
              title={'Fold'}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonFold}
              titleStyle={styles.TableButtonTitle}
              onPress={onFoldPress}
            />
          ) : null}
          {zoomGameActions?.length && zoomGameActions.includes(ACTION_ID['FAST_FOLD']) ? (
            <Button
              title={'Fast Fold'}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonFold}
              titleStyle={styles.TableButtonTitle}
              onPress={onFastFoldPress}
            />
          ) : null}
          {actionData?.callAmount ? (
            <Button
              title={`Call ${store.PokerTables.getFormattedBalance(
                actionData.callAmount,
                gameState.state?.gameBigBlind,
                gameState.state?.isTourney,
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
