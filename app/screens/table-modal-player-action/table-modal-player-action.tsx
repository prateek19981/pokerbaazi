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
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { styles } from './table-modal-player-action.styles'
import { ModalTablePlayerActionProps } from './table-modal-player-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync, useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'
import { observer } from 'mobx-react-lite'
import { opacity } from 'react-native-redash'
import { Device } from '@utils'

const ANIMATION_DURATION = 50

export const TableModalPlayerAction: React.FunctionComponent<ModalTablePlayerActionProps> = memo(
  observer(props => {
    const { tableId } = props
    const store = useStores()
    const gameTable = tableId && store.GameTables.get(tableId)
    const { callAmount = 0, check = false, fold = false, raised = null } = gameTable ? gameTable.userTurnOptions : {}
    const maxValue = raised && raised.max
    const minValue = raised && raised.min
    const raiseStep = gameTable ? gameTable.bigBlind || 1 : 1
    const [sliderVisible, setSliderVisible] = useState(false)
    const [raiseValue, setRaiseValue] = useState(minValue)
    const [editEnabled, setEditEnabled] = useState(false)
    const visible = gameTable && gameTable.isSeated && +gameTable.whoseTurn === gameTable.seatId
    const fadeValue = useRef(new Animated.Value(1)).current

    useEffect(() => {
      visible && !sliderVisible && setRaiseValue(minValue)
      !visible && sliderVisible && setSliderVisible(false)
    }, [gameTable && gameTable.userTurnOptions])

    const onFoldPress = () => {
      gameTable.gameFoldAction()
    }
    const onCallPress = () => {
      gameTable.gameCallAction()
    }
    const onCheckPress = () => {
      gameTable.gameCheckAction()
    }
    const onRaiseRequest = () => {
      gameTable.gameRaiseAction(raiseValue)
    }
    const onRaisePress = () => {
      setSliderVisible(true)
    }

    const onSliderIncreasePress = () => {
      if (raiseValue + raiseStep <= maxValue) {
        setRaiseValue(raiseValue + raiseStep)
      }
    }
    const onSliderDecreasePress = () => {
      if (raiseValue - raiseStep >= minValue) {
        setRaiseValue(raiseValue - raiseStep)
      }
    }
    const onAllInPress = () => {
      setRaiseValue(maxValue)
    }
    const onDoublePress = () => {
      setRaiseValue(minValue * 2)
    }
    const onTwoAndHalfPress = () => {
      setRaiseValue(minValue * 2.5)
    }
    const onTriplePress = () => {
      setRaiseValue(minValue * 3)
    }

    const onChangeText = text => {
      const value = +text
      if (value >= minValue && value <= maxValue) {
        setRaiseValue(+text)
      }
    }

    const showHideMainActionButtons = (show: boolean) => {
      Animated.timing(fadeValue, {
        toValue: show ? 1 : 0,
        duration: ANIMATION_DURATION,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start()
    }

    return (
      <View style={[styles.Container, !visible && { display: 'none' }]} pointerEvents={'box-none'}>
        <View style={[styles.ButtonContainer, {}]}>
          <Animated.View style={[styles.ButtonSubContainer, { opacity: fadeValue }]}>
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
          </Animated.View>
          {raised ? (
            <Button
              title="Raise"
              containerStyle={styles.ButtonCommon}
              buttonStyle={styles.ButtonRaise}
              titleStyle={styles.ButtonTitle}
              onPress={onRaisePress}
            />
          ) : null}
        </View>

        <SwipeModal
          enableSwipe={false}
          isVisible={sliderVisible}
          onBackdropPress={() => setSliderVisible(false)}
          onModalHide={() => setSliderVisible(false)}
          showHeader={false}
          containerStyle={styles.Modal}
          animationDuration={ANIMATION_DURATION}
          inOutAnimation={'fade'}
          backdropColor={colors.transparent}
          onModalClosing={() => showHideMainActionButtons(true)}
          onModalOpening={() => showHideMainActionButtons(false)}
          contentContainerStyle={Device.isIOS && styles.ModalContentContainer}
        >
          <TouchableWithoutFeedback onPress={() => setSliderVisible(false)}>
            <Animated.View>
              {maxValue && minValue ? (
                <Animated.View style={styles.ButtonContainer}>
                  <View style={{ flex: 2, flexDirection: 'row' }}>
                    <Button
                      title="2x"
                      containerStyle={styles.ButtonCommon}
                      buttonStyle={styles.ButtonRaiseCommon}
                      titleStyle={styles.ButtonTitle}
                      onPress={onDoublePress}
                    />
                    <Button
                      title={`2.5x`}
                      containerStyle={styles.ButtonCommon}
                      buttonStyle={styles.ButtonRaiseCommon}
                      titleStyle={styles.ButtonTitle}
                      onPress={onTwoAndHalfPress}
                    />
                    <Button
                      title={`3x`}
                      containerStyle={styles.ButtonCommon}
                      buttonStyle={styles.ButtonRaiseCommon}
                      titleStyle={styles.ButtonTitle}
                      onPress={onTriplePress}
                    />
                  </View>
                  <View style={styles.RaiseContainer}>
                    <View style={styles.SliderTextContainer}>
                      <Input
                        inputContainerStyle={styles.InputUnderline}
                        containerStyle={styles.InputContainer}
                        value={`${!editEnabled && raiseValue === maxValue ? 'All In' : raiseValue}`}
                        inputStyle={styles.InputText}
                        onChangeText={onChangeText}
                        onFocus={() => setEditEnabled(true)}
                        onBlur={() => setEditEnabled(false)}
                      />
                    </View>
                    <View style={styles.SliderContainer}>
                      <RangeSlider
                        activeColor={colors.palette.blue}
                        inActiveColor={colors.palette.grey36}
                        horizontal={false}
                        sliderMin={minValue}
                        sliderMax={maxValue}
                        step={raiseStep}
                        handleSize={25}
                        barWidth={6}
                        snapping={true}
                        value={raiseValue}
                        containerStyle={styles.Slider}
                        onValueChange={setRaiseValue}
                      />
                      <View style={styles.SliderButtonContainer}>
                        <Button
                          title="+"
                          containerStyle={{ borderRadius: 0 }}
                          buttonStyle={styles.SliderButton}
                          titleStyle={styles.SliderButtonText}
                          onPress={onSliderIncreasePress}
                        />
                        <View style={styles.DividerContainer} />
                        <Button
                          title="-"
                          containerStyle={{ borderRadius: 0 }}
                          buttonStyle={styles.SliderButton}
                          titleStyle={styles.SliderButtonText}
                          onPress={onSliderDecreasePress}
                        />
                      </View>
                    </View>
                    <Button
                      title="Raise"
                      containerStyle={{ width: '100%' }}
                      buttonStyle={styles.ButtonRaise}
                      titleStyle={styles.ButtonTitle}
                      onPress={onRaiseRequest}
                    />
                  </View>
                </Animated.View>
              ) : null}
            </Animated.View>
          </TouchableWithoutFeedback>
        </SwipeModal>
      </View>
    )
  }),
)
