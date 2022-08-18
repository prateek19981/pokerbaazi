import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Animated, View, Text } from 'react-native'

import { AnimatedFastImage, Button, CustomImage, CustomTouchableOpacity } from '@components'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './poker-modal-player-action.styles'
import { PokerModalPlayerActionProps } from './poker-modal-player-action.props'
import { useGameState } from '../../poker-table-main/poker-table-main-state'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { AudioPlayer, images } from '@utils'

const onPressInOut = (animatedButtonScale, isPressed) => {
  Animated.timing(animatedButtonScale, {
    toValue: isPressed ? 6 : 0,
    useNativeDriver: true,
    duration: 150,
  }).start()
}

const animatedButtonAllinScale = new Animated.Value(0)
const animatedButtonFoldScale = new Animated.Value(0)

export const PokerModalPlayerAction: React.FunctionComponent<PokerModalPlayerActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onRaisePress } = props
    const store = useStores()
    const gameState = useGameState(table?.roomId)
    const opacity = useRef(new Animated.Value(0)).current
    const [actionData, setActionData] = useState<any>(null)
    const actionsContainerRef = useRef<View>(null)
    const commonModalRef = useRef(null)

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
      actionsContainerRef.current && actionsContainerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto', style: { position: 'absolute' } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true
      }).start()

    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    const fold = async () => {
      commonModalRef.current?.hide()
      hide()
      await table.c.gameFoldAction(7)
    }

    const hideCommonModal = () => {
      commonModalRef.current?.hide()
    }

    const onFoldPress = async () => {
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
      AudioPlayer.playSoundNew('allinVoice', false).then(() => {})
      hide()
      await table.c.gameAllInAction()
    }

    const AoFActionButtons = () => (
        <>
          <PokerModalCommon ref={commonModalRef} />
          <View ref={actionsContainerRef} style={styles.AofContainer}>
            <CustomTouchableOpacity activeOpacity={1} style={styles.AofSubContainer} onPress={onFoldPress} onPressIn={() => onPressInOut(animatedButtonFoldScale, true)} onPressOut={() => onPressInOut(animatedButtonFoldScale, false)}>
              <CustomImage
                resizeMode={'contain'}
                source={images['image_aof_button_shadow']}
                style={[styles.ButtonCommonAof, styles.ButtonCommonAofShadow]}
              />
              <AnimatedFastImage
                resizeMode={'contain'}
                source={images['image_aof_fold_button']}
                style={[styles.ButtonCommonAof, styles.ButtonAofFold, { transform: [{ translateY: animatedButtonFoldScale }] }]}
              />
            </CustomTouchableOpacity>
            <CustomTouchableOpacity activeOpacity={1} style={styles.AofSubContainer} onPress={onAllIn} onPressIn={() => onPressInOut(animatedButtonAllinScale, true)} onPressOut={() => onPressInOut(animatedButtonAllinScale, false)}>
              <CustomImage
                resizeMode={'contain'}
                source={images['image_aof_button_shadow']}
                style={[styles.ButtonCommonAof, styles.ButtonCommonAofShadow]}
              />
              <AnimatedFastImage
                resizeMode={'contain'}
                source={images['image_aof_allin_button']}
                style={[styles.ButtonCommonAof, styles.ButtonAofAllin, { transform: [{ translateY: animatedButtonAllinScale }] }]}
              />
            </CustomTouchableOpacity>
          </View>
        </>
    )

    if (table?.lobbyId === 12) {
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
