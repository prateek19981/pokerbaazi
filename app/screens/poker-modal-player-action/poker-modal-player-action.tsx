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
    const store = useStores()
    const opacity = useRef(new Animated.Value(0)).current
    // const [isHidden, setIsHidden] = useState(false)
    const [actionData, setActionData] = useState<any>(null) // TODO: Not sure if we can remove this useState.
    const actionsRef = useRef(null)

    const start = (show: boolean) => {
      if (show) {
        // setIsHidden(false)
        actionsRef.current && actionsRef.current.show()
      } else {
        actionsRef.current && actionsRef.current.hide()
        // setIsHidden(true)
        setActionData(null)
      }
    }

    const show = useRef(() => {
      start(true)
    }).current

    const hide = useRef(() => {
      start(false)
    }).current

    const setData = useCallback(
      (callAmount, check, fold, raised) => {
        setActionData({ callAmount, check, fold, raised })
      },
      [actionData],
    )

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const onFoldPress = async () => {
      start(false)
      await table.gameFoldAction()
    }

    const onCallPress = async () => {
      start(false)
      await table.gameCallAction()
    }

    const onCheckPress = async () => {
      start(false)
      await table.gameCheckAction()
    }

    if (!actionData) return null

    return (
      <View style={styles.Container}>
        <SwipeModal
          ref={actionsRef}
          enableSwipe={false}
          showHeader={false}
          inOutAnimation={'fade'}
          animationDuration={50}
          backdropColor={colors.transparent}
        >
          <View style={styles.ButtonContainer}>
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
          </View>
        </SwipeModal>
      </View>
    )
  }),
)
