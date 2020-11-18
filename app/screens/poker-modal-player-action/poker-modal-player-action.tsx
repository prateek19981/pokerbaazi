import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { useStores } from '@models'
import { Button } from 'react-native-elements'
import { SwipeModal } from '@components'
import { colors } from '@theme'

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const opacity = useRef(new Animated.Value(0)).current
    const [actionData, setActionData] = useState<any>(null)
    const actionsRef = useRef(null)
    const actionsContainerRef = useRef(null)
    const actionButtonRefs = useRef<Array<View>>([]).current

    const hide = useRef(() => {
      actionsRef.current && actionsRef.current.hide()
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none' })
    }).current

    const show = useRef(() => {
      actionsRef.current && actionsRef.current.show()
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto' })
    }).current

    const setData = useRef(userActions => setActionData(userActions)).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onFoldPress = async () => {
      hide()
      table.setCurrentBetAmount(0)
      await table.c.gameFoldAction()
    }

    const onCallPress = async () => {
      hide()
      table.setCurrentBetAmount(actionData.callAmount)
      await table.c.gameCallAction()
    }

    const onCheckPress = async () => {
      hide()
      table.setCurrentBetAmount(0)
      await table.c.gameCheckAction()
    }

    return (
      <View style={styles.Container} ref={actionsContainerRef} pointerEvents={'none'}>
        <SwipeModal
          ref={actionsRef}
          enableSwipe={false}
          showHeader={false}
          inOutAnimation={'fade'}
          animationDuration={50}
          backdropColor={colors.transparent}
        >
          {
            actionData ? <View style={styles.ButtonContainer}>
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
            </View> : null
          }
        </SwipeModal>
      </View>
    )
  }),
)
