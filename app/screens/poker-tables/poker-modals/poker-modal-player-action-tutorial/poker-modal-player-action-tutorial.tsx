import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, View } from 'react-native'

import { Button, CustomLottieView, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'

import { styles } from './poker-modal-player-action-tutorial.styles'
import { PokerModalPlayerActionTutorialProps } from './poker-modal-player-action-tutorial.props'

import pointerLottie from './assets/finger-gesture.json'
import pulseLottie from './assets/pulse.json'
import { Device } from '@utils'

export const PokerModalPlayerActionTutorial: React.FunctionComponent<PokerModalPlayerActionTutorialProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const gameState = table?.c?.gameState || {}
    const opacity = useRef(new Animated.Value(0)).current
    const [actionData, setActionData] = useState<any>(null)
    const actionsContainerRef = useRef<View>(null)

    const setData = useRef((userActions) => setActionData(userActions)).current

    const hide = useRef(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }).start()
      actionsContainerRef.current &&
        actionsContainerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative' } })
    }).current

    const show = useRef((data) => {
      data && setData(data)
      actionsContainerRef.current &&
        actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true,
      }).start()
    }).current

    const showTutorialActionButtons = () => {
      store.PokerTables?.activeTable?.setShowPauseButton?.(true)
      store.PokerTables?.activeTable?.setShowNextButton?.(true)
    }

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const fold = async () => {
      hide()
      await table.c.gameFoldAction(7)
    }

    const onFoldPress = async () => {
      fold()
    }

    const onCallPress = async () => {
      /** added only in case of call action because of a single case where
       * we need to wait for narrator to complete even if user has clicked on action button  */
      showTutorialActionButtons()

      hide()
      await table.c.gameCallAction()
    }

    const onCheckPress = async () => {
      hide()
      await table.c.gameCheckAction()
    }

    const buttonDisabledStatus = (button) => {
      return actionData?.actionButton !== button
    }

    const LOTTIE_POSITION = {
      Fold: { value: 5, callback: onFoldPress },
      Call: { value: Device.screenWidth / 3, callback: onCallPress },
      Check: { value: Device.screenWidth / 3, callback: onCheckPress },
      Raise: { value: Device.screenWidth / 1.58, callback: onRaisePress },
    }

    const handleOnPressButton = () => {
      LOTTIE_POSITION[actionData?.actionButton]?.callback()
    }

    return (
      <>
        <Animated.View ref={actionsContainerRef} style={[styles.Container, { opacity }]}>
          <View style={[styles.LottieContainer, { left: LOTTIE_POSITION[actionData?.actionButton]?.value }]}>
            <View>
              <CustomLottieView style={styles.pulseLottie} source={pulseLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
              <CustomLottieView style={styles.pointerLottie} source={pointerLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
            </View>
          </View>
          <View style={[styles.TransparentContainer, { left: LOTTIE_POSITION[actionData?.actionButton]?.value }]}>
            <CustomTouchableOpacity style={styles.Transparent} activeOpacity={1} onPress={handleOnPressButton}></CustomTouchableOpacity>
          </View>

          {actionData?.fold ? (
            <View style={buttonDisabledStatus('Fold') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
              <Button
                disabled={buttonDisabledStatus('Fold')}
                disabledStyle={styles.FoldDisabled}
                disabledTitleStyle={styles.TableButtonTitleDisabled}
                title={'Fold'}
                buttonStyle={styles.ButtonFold}
                titleStyle={styles.TableButtonTitle}
                onPress={onFoldPress}
              />
            </View>
          ) : null}
          {actionData?.callAmount ? (
            <View style={buttonDisabledStatus('Call') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
              <Button
                disabled={buttonDisabledStatus('Call')}
                disabledStyle={styles.ButtonDisabled}
                disabledTitleStyle={styles.TableButtonTitleDisabled}
                title={`Call ${store.PokerTables.getFormattedBalance(
                  actionData.callAmount,
                  gameState?.gameBigBlind,
                  gameState?.isTourney,
                )}`}
                buttonStyle={styles.CommonButton}
                titleStyle={styles.TableButtonTitle}
                onPress={onCallPress}
              />
            </View>
          ) : null}
          {actionData?.check ? (
            <View style={buttonDisabledStatus('Check') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
              <Button
                disabled={buttonDisabledStatus('Check')}
                disabledStyle={styles.ButtonDisabled}
                disabledTitleStyle={styles.TableButtonTitleDisabled}
                title={'Check'}
                buttonStyle={styles.CommonButton}
                titleStyle={styles.TableButtonTitle}
                onPress={onCheckPress}
              />
            </View>
          ) : null}

          {actionData?.raise ? (
            <View style={buttonDisabledStatus('Raise') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
              <Button
                disabled={buttonDisabledStatus('Raise')}
                disabledStyle={styles.ButtonRaiseDisabled}
                disabledTitleStyle={styles.TableButtonTitleDisabled}
                title={'Raise'}
                buttonStyle={styles.ButtonRaise}
                titleStyle={styles.TableButtonTitle}
                onPress={onRaisePress}
              />
            </View>
          ) : null}
        </Animated.View>
      </>
    )
  }),
  () => true,
)
