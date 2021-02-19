import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { SwipeModal } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress, tableIndex } = props
    const store = useStores()
    const gameState = useGameState(tableIndex)
    const opacity = useRef(new Animated.Value(0)).current
    const [actionData, setActionData] = useState<any>({ fold: true, callAmount: 500 })
    // const actionsRef = useRef(null)
    const actionsContainerRef = useRef<View>(null)
    const commonModalRef = useRef(null)

    const setData = useRef(userActions => setActionData(userActions)).current

    const hide = useRef(() => {
      // actionsRef.current && actionsRef.current.hide()
      Animated.timing(opacity, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true
      }).start()
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative' } })
    }).current

    const show = useRef((data) => {
      data && setData(data)
      // actionsRef.current && actionsRef.current.show()
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: 50,
        useNativeDriver: true
      }).start()

    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const fold = async () => {
      commonModalRef.current.hide()
      hide()
      await table.c.gameFoldAction()
    }

    const onFoldPress = async () => {
      if (actionData?.check) {
        commonModalRef.current.show({
          message: 'You have an option to check. Are you sure you want to fold?',
          buttons: [{ label: 'Okay', handler: fold }, { label: 'Cancel', handler: commonModalRef.current.hide }]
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

    return (
      <>
        <PokerModalCommon ref={commonModalRef}/>
        <Animated.View ref={actionsContainerRef} style={[styles.Container, { opacity }]}>
          {actionData?.fold ? (
            <TouchableOpacity style={styles.ButtonFold} onPress={onFoldPress} activeOpacity={0.6}>
              <Text style={styles.TableButtonTitle}>
                    Fold
              </Text>
            </TouchableOpacity>
          ) : null}
          {actionData?.callAmount ? (
            <TouchableOpacity style={styles.ButtonCall} onPress={onCallPress} activeOpacity={0.6}>
              <Text style={styles.TableButtonTitle}>
                {`Call ${store.PokerTables.getFormattedBalance(actionData.callAmount, gameState.state?.gameBigBlind)}`}
              </Text>
            </TouchableOpacity>
          ) : null}
          {actionData?.check ? (
            <TouchableOpacity style={styles.ButtonCall} onPress={onCheckPress} activeOpacity={0.6}>
              <Text style={styles.TableButtonTitle}>
                    Check
              </Text>
            </TouchableOpacity>
          ) : null}

          {actionData?.raise ? (
            <TouchableOpacity style={styles.ButtonRaise} onPress={onRaisePress} activeOpacity={0.6}>
              <Text style={styles.TableButtonTitle}>
                  Raise
              </Text>
            </TouchableOpacity>
          ) : null}
        </Animated.View>
      </>
    )
  }),
  () => true)
