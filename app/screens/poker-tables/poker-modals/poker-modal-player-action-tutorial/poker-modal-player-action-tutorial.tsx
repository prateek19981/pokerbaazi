import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { Animated, View } from 'react-native'

import { Button, CustomLottieView, CustomTouchableOpacity } from '@components'
import { PokerTableType, useStores } from '@models'
import { Device } from '@utils'

import { styles } from './poker-modal-player-action-tutorial.styles'

import pointerLottie from './assets/finger-gesture.json'
import pulseLottie from './assets/pulse.json'
import { PokerGameUtils } from '../../poker-table-main/utils'

export interface PokerModalPlayerActionTutorialProps {
  ref?: Ref<{ show: any; hide: any; setData: any }>
  table: PokerTableType
  onRaisePress: () => void
}

export const PokerModalPlayerActionTutorial: React.FunctionComponent<PokerModalPlayerActionTutorialProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const gameState = table?.c?.gameState || {}
    const opacity = useRef(new Animated.Value(0)).current
    const [actionData, setActionData] = useState<any>(null)
    const [highlight, setHighlight] = useState<any>(false)
    const actionsContainerRef = useRef<View>(null)

    const setData = useRef((userActions) => setActionData(userActions)).current

    const hide = useRef(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true
      }).start()
      actionsContainerRef.current?.setNativeProps({ display: 'none', pointerEvents: 'none', style: { position: 'relative' } })
      setHighlight(false)
    }).current

    const show = useRef((data) => {
      data && setData(data)
      data?.highlight && setHighlight(true)
      actionsContainerRef.current?.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true
      }).start()
    }).current

    const showTutorialActionButtons = () => {
      store.PokerTables.activeTable?.setShowControllerButton?.(true)
    }

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const fold = async () => {
      hide()
      await table.c.gameFoldAction(7)
    }

    const onFoldPress = (): void => {
      if (highlight) return
      fold()
    }

    const onCallPress = async () => {
      if (highlight) return
      /** added only in case of call action because of a single case where
       * we need to wait for narrator to complete even if user has clicked on action button  */
      showTutorialActionButtons()

      hide()
      await table.c.gameCallAction()
    }

    const onCheckPress = async () => {
      if (highlight) return
      hide()
      await table.c.gameCheckAction()
    }

    const handleOnRaisePress = () => {
      if (highlight) return
      onRaisePress()
    }

    const buttonDisabledStatus = (button) => actionData?.actionButton !== button

    const LOTTIE_POSITION = {
      Fold: { value: 35 * Device.tableScale, callback: onFoldPress },
      Call: { value: Device.screenWidth / 2.3, callback: onCallPress },
      Check: { value: Device.screenWidth / 2.3, callback: onCheckPress },
      Raise: { value: Device.screenWidth / 1.35, callback: onRaisePress }
    }

    const handleOnPressButton = () => {
      LOTTIE_POSITION[actionData?.actionButton]?.callback()
    }

    const pointerStyle = {
      left: LOTTIE_POSITION[actionData?.actionButton]?.value,
      opacity: actionData ? 1 : 0
    }

    return (
      <>
        <Animated.View ref={actionsContainerRef} style={[styles.Container, { opacity }]}>

          {actionData?.fold
            ? (
              <View style={buttonDisabledStatus('Fold') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
                <Button
                  disabled={buttonDisabledStatus('Fold')}
                  activeOpacity={!highlight ? 0.3 : 1}
                  disabledStyle={styles.FoldDisabled}
                  disabledTitleStyle={styles.TableButtonTitleDisabled}
                  title={'Fold'}
                  buttonStyle={styles.ButtonFold}
                  titleStyle={styles.TableButtonTitle}
                  onPress={onFoldPress}
                />
              </View>
            )
            : null}
          {actionData?.callAmount
            ? (
              <View style={buttonDisabledStatus('Call') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
                <Button
                  disabled={buttonDisabledStatus('Call')}
                  activeOpacity={!highlight ? 0.3 : 1}
                  disabledStyle={styles.ButtonDisabled}
                  disabledTitleStyle={styles.TableButtonTitleDisabled}
                  title={`Call ${PokerGameUtils.getFormattedGameBalance(actionData.callAmount, gameState?.gameBigBlind, false)}`}
                  buttonStyle={styles.CommonButton}
                  titleStyle={styles.TableButtonTitle}
                  onPress={onCallPress}
                />
              </View>
            )
            : null}
          {actionData?.check
            ? (
              <View style={buttonDisabledStatus('Check') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
                <Button
                  disabled={buttonDisabledStatus('Check')}
                  disabledStyle={styles.ButtonDisabled}
                  activeOpacity={!highlight ? 0.3 : 1}
                  disabledTitleStyle={styles.TableButtonTitleDisabled}
                  title={'Check'}
                  buttonStyle={styles.CommonButton}
                  titleStyle={styles.TableButtonTitle}
                  onPress={onCheckPress}
                />
              </View>
            )
            : null}

          {actionData?.raise
            ? (
              <View style={buttonDisabledStatus('Raise') ? styles.CommonButtonDisabled : styles.CommonButtonActive}>
                <Button
                  disabled={buttonDisabledStatus('Raise')}
                  activeOpacity={!highlight ? 0.3 : 1}
                  disabledStyle={styles.ButtonRaiseDisabled}
                  disabledTitleStyle={styles.TableButtonTitleDisabled}
                  title={'Raise'}
                  buttonStyle={styles.ButtonRaise}
                  titleStyle={styles.TableButtonTitle}
                  onPress={handleOnRaisePress}
                />
              </View>
            )
            : null}

          {!highlight && (
            <>
              <View style={[styles.LottieContainer, pointerStyle]}>
                <CustomLottieView style={styles.PulseLottie} source={pulseLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
                <CustomLottieView style={styles.PointerLottie} source={pointerLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
              </View>
              <View style={[styles.TransparentContainer, pointerStyle]}>
                <CustomTouchableOpacity style={styles.Transparent} activeOpacity={1} onPress={handleOnPressButton} />
              </View>
            </>
          )}
        </Animated.View>
      </>
    )
  }),
  () => true
)

PokerModalPlayerActionTutorial.displayName = 'PokerModalPlayerActionTutorial'