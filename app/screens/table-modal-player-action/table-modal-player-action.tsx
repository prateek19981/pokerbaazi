import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import {
  Animated,
  Easing,
  FlatList,
  Switch,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { colors, fonts } from '@theme'
import { styles } from './table-modal-player-action.styles'
import { ModalTablePlayerActionProps } from './table-modal-player-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync, useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'
import { observer } from 'mobx-react-lite'
import { opacity } from 'react-native-redash'
import { Device } from '@utils'

export const TableModalPlayerAction: React.FunctionComponent<ModalTablePlayerActionProps> = memo(
  observer(props => {
    const { tableId, visible, callAmount, check, fold, duration, raised, onCloseModal, onRaisePress } = props
    const store = useStores()
    const gameTable = tableId && store.GameTables.get(tableId)
    const opacity = useRef(new Animated.Value(0)).current
    const [isHidden, setIsHidden] = useState(false)

    const showHideMainActionButtons = (show: boolean) => {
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
    }
    const onFoldPress = () => {
      // Uncomment for user action calls
      // gameTable.gameFoldAction()
      showHideMainActionButtons(false)
    }
    const onCallPress = () => {
      // Uncomment for user action calls
      // gameTable.gameCallAction()
      showHideMainActionButtons(false)
    }
    const onCheckPress = () => {
      // Uncomment for user action calls
      // gameTable.gameCheckAction()
      showHideMainActionButtons(false)
    }
    useEffect(() => {
      showHideMainActionButtons(visible)
    }, [visible])

    return (
      <View style={[styles.Container, isHidden && { display: 'none' }]}>
        <Animated.View style={[styles.ButtonContainer, { opacity }]}>
          <View style={styles.ButtonSubContainer}>
            {fold ? (
              <Button
                title="Fold"
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonFold}
                titleStyle={styles.ButtonTitle}
                onPress={onFoldPress}
              />
            ) : null}
            {callAmount ? (
              <Button
                title={`Call ${callAmount}`}
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonCall}
                titleStyle={styles.ButtonTitle}
                onPress={onCallPress}
              />
            ) : null}
            {check ? (
              <Button
                title={`Check`}
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonCall}
                titleStyle={styles.ButtonTitle}
                onPress={onCheckPress}
              />
            ) : null}
          </View>
          {raised ? (
            <Button
              title="Raise"
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonRaise}
              titleStyle={styles.ButtonTitle}
              onPress={onRaisePress}
            />
          ) : null}
        </Animated.View>
      </View>
    )
  }),
)
