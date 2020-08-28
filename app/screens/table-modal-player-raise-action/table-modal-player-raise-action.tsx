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
import { styles } from './table-modal-player-raise-action.styles'
import { TableModalPlayerRaiseActionProps } from './table-modal-player-raise-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync, useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'
import { observer } from 'mobx-react-lite'
import { opacity } from 'react-native-redash'
import { Device } from '@utils'

export const TableModalPlayerRaiseAction: React.FunctionComponent<TableModalPlayerRaiseActionProps> = memo(
  observer(props => {
    const { tableId, visible, maxValue, minValue, duration, onCloseModal, onRaisePress } = props
    const store = useStores()
    const gameTable = tableId && store.GameTables.get(tableId)
    const raiseStep = gameTable ? gameTable.bigBlind || 1 : 1
    const [raiseValue, setRaiseValue] = useState(minValue)
    const [editEnabled, setEditEnabled] = useState(false)
    const fadeValue = useRef(new Animated.Value(1)).current

    useEffect(() => {
      setRaiseValue(minValue)
    }, [visible])
    useEffect(() => {
      if (maxValue && minValue === maxValue) setRaiseValue(maxValue)
    }, [minValue, maxValue])
    const onRaiseRequest = () => {
      // Uncomment for user action calls
      // gameTable.gameRaiseAction(raiseValue)
      onRaisePress && onRaisePress()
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
        showHeader={false}
        containerStyle={styles.Modal}
        animationDuration={duration}
        inOutAnimation={'fade'}
        backdropColor={colors.transparent}
      >
        <TouchableWithoutFeedback onPress={onCloseModal}>
          <Animated.View>
            {maxValue && minValue ? (
              <Animated.View style={styles.ButtonContainer}>
                <View style={styles.RaiseMultipleContainer}>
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
                      value={`${!editEnabled && raiseValue === maxValue ? 'All In' : raiseValue || 0}`}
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
                      step={0.01}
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
                    containerStyle={styles.ButtonRaiseContainer}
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
    )
  }),
)
