import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-action.styles'
import { ModalTablePlayerActionProps } from './poker-modal-player-action.props'
import { useStores } from '@models'
import { Button } from 'react-native-elements'

export const PokerModalPlayerAction: React.FunctionComponent<ModalTablePlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { tableIndex, onRaisePress } = props
    const store = useStores()
    const gameTable = store.PokerTableMain.openTablesCount > tableIndex && store.PokerTableMain.getTable(tableIndex)
    const opacity = useRef(new Animated.Value(0)).current
    const [isHidden, setIsHidden] = useState(false)
    const [actionData, setActionData] = useState<any>(null)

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
            setActionData(null)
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
    const setData = useCallback((callAmount, check, fold, raised) => {
      setActionData({ callAmount, check, fold, raised })
    }, [])

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onFoldPress = async () => {
      start(false)
      await gameTable.gameFoldAction()
    }

    const onCallPress = async () => {
      start(false)
      await gameTable.gameCallAction()
    }

    const onCheckPress = async () => {
      start(false)
      await gameTable.gameCheckAction()
    }

    if (!actionData) return null

    return (
      <View style={[styles.Container, isHidden && { display: 'none' }]}>
        <Animated.View style={[styles.ButtonContainer, { opacity }]}>
          <View style={styles.ButtonSubContainer}>
            {actionData.fold ? (
              <Button
                title="Fold"
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonFold}
                titleStyle={styles.TableButtonTitle}
                onPress={onFoldPress}
              />
            ) : null}
            {actionData.callAmount ? (
              <Button
                title={`Call ${actionData.callAmount}`}
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonCall}
                titleStyle={styles.TableButtonTitle}
                onPress={onCallPress}
              />
            ) : null}
            {actionData.check ? (
              <Button
                title={`Check`}
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonCall}
                titleStyle={styles.TableButtonTitle}
                onPress={onCheckPress}
              />
            ) : null}
          </View>
          {actionData.raised ? (
            <Button
              title="Raise"
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonRaise}
              titleStyle={styles.TableButtonTitle}
              onPress={onRaisePress}
            />
          ) : null}
        </Animated.View>
      </View>
    )
  }),
)
