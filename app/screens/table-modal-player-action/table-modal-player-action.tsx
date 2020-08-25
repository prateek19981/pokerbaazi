import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, FlatList, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { colors, fonts } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { styles } from './table-modal-player-action.styles'
import { ModalTablePlayerActionProps } from './table-modal-player-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync, useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'
import { observer } from 'mobx-react-lite'

export const TableModalPlayerAction: React.FunctionComponent<ModalTablePlayerActionProps> = memo(
  observer(props => {
    const { onCloseModal, visible, tableId } = props
    const store = useStores()
    const gameTable = tableId && store.GameTables.get(tableId)
    const { callAmount, check, fold, raised } = gameTable && gameTable.userTurnOptions
    const maxValue = raised && raised.max
    const minValue = raised && raised.min
    const raiseStep = gameTable ? gameTable.bigBlind || 1 : 1
    const [sliderVisible, setSliderVisible] = useState(false)
    const [raiseValue, setRaiseValue] = useState(minValue)
    const [editEnabled, setEditEnabled] = useState(false)
    useEffect(() => {
      visible && !sliderVisible && setRaiseValue(minValue)
      !visible && sliderVisible && setSliderVisible(false)
    }, [gameTable.userTurnOptions])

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

    return (
      <SwipeModal
        enableSwipe={false}
        isVisible={visible}
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        containerStyle={styles.Modal}
        animationDuration={0}
      >
        <TouchableWithoutFeedback onPress={onCloseModal}>
          <Animated.View>
            {sliderVisible && maxValue && minValue ? (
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
            ) : (
              <View style={styles.ButtonContainer}>
                <View style={{ flex: 2, flexDirection: 'row' }}>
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
              </View>
            )}
          </Animated.View>
        </TouchableWithoutFeedback>
      </SwipeModal>
    )
  }),
)
