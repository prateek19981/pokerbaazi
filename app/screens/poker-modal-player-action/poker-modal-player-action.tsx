import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-action.styles'
import { ModalTablePlayerActionProps } from './poker-modal-player-action.props'
import { useStores } from '@models'
import { Button } from 'react-native-elements'

export const PokerModalPlayerAction: React.FunctionComponent<ModalTablePlayerActionProps> = memo(props => {
  const { tableIndex, visible, callAmount, check, fold, duration, raised, onCloseModal, onRaisePress } = props
  const store = useStores()
  const gameTable = store.PokerTableMain.openTablesLength > tableIndex && store.PokerTableMain.getOpenTable(tableIndex)
  const opacity = useRef(new Animated.Value(0)).current
  const [isHidden, setIsHidden] = useState(false)
  const showHideMainActionButtons = useCallback(
    (show: boolean) => {
      if (show) {
        setIsHidden(false)
      }
      Animated.timing(opacity, {
        toValue: show ? 1 : 0,
        duration: duration,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        if (!show) {
          setIsHidden(true)
          onCloseModal && onCloseModal()
        }
      })
    },
    [duration, onCloseModal, opacity],
  )
  const onFoldPress = async () => {
    showHideMainActionButtons(false)
    // await gameTable.gameFoldAction() // TODO : Uncomment after debugging
  }

  const onCallPress = async () => {
    showHideMainActionButtons(false)
    // await gameTable.gameCallAction() // TODO : Uncomment after debugging
  }

  const onCheckPress = async () => {
    showHideMainActionButtons(false)
    // await gameTable.gameCheckAction() // TODO : Uncomment after debugging
  }

  useEffect(() => {
    showHideMainActionButtons(visible)
  }, [showHideMainActionButtons, visible])

  return (
    <View style={[styles.Container, isHidden && { display: 'none' }]}>
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        <View style={styles.ButtonSubContainer}>
          {fold ? (
            <Button
              title="Fold"
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonFold}
              titleStyle={styles.TableButtonTitle}
              onPress={onFoldPress}
            />
          ) : null}
          {callAmount ? (
            <Button
              title={`Call ${callAmount}`}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonCall}
              titleStyle={styles.TableButtonTitle}
              onPress={onCallPress}
            />
          ) : null}
          {check ? (
            <Button
              title={`Check`}
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonCall}
              titleStyle={styles.TableButtonTitle}
              onPress={onCheckPress}
            />
          ) : null}
        </View>
        {raised ? (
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
})
