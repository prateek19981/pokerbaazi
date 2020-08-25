import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { colors, fonts } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { styles } from './table-modal-player-action.styles'
import { ModalTablePlayerActionProps } from './table-modal-player-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync, useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'

export const TableModalPlayerAction: React.FunctionComponent<ModalTablePlayerActionProps> = memo(props => {
  const { onCloseModal, visible, tableId } = props
  const callValue = 150
  const maxValue = 900
  const minValue = 0
  const [sliderVisible, setSliderVisible] = useState(false)
  const [sliderValue, setSliderValue] = useState(callValue)
  const [editEnabled, setEditEnabled] = useState(false)

  const store = useStores()
  const gameTable = tableId && store.GameTables.get(tableId)
  const onFoldPress = () => {}
  const onCallPress = () => {}

  const onRaisePress = () => {
    setSliderVisible(true)
  }

  const onSliderIncreasePress = () => {
    if (sliderValue < maxValue) {
      setSliderValue(sliderValue + 1)
    }
  }
  const onSliderDecreasePress = () => {
    if (sliderValue > minValue) {
      setSliderValue(sliderValue - 1)
    }
  }
  const onAllInPress = () => {
    setSliderValue(maxValue)
  }
  const onDoublePress = () => {
    setSliderValue(callValue * 2)
  }
  const onTriplePress = () => {
    setSliderValue(callValue * 3)
  }

  const onChangeText = text => {
    const value = +text
    if (value >= minValue && value <= maxValue) {
      setSliderValue(+text)
    }
  }

  return (
    <SwipeModal
      isVisible={visible}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      containerStyle={styles.Modal}
      animationDuration={0}
    >
      <TouchableWithoutFeedback onPress={onCloseModal}>
        <View>
          {sliderVisible ? (
            <View style={styles.ButtonContainer}>
              <Button
                title="2x"
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonFold}
                titleStyle={styles.ButtonTitle}
                onPress={onDoublePress}
              />
              <Button
                title={`3x`}
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonCall}
                titleStyle={styles.ButtonTitle}
                onPress={onTriplePress}
              />
              <View style={styles.RaiseContainer}>
                <View style={styles.SliderTextContainer}>
                  <Input
                    inputContainerStyle={styles.InputUnderline}
                    containerStyle={styles.InputContainer}
                    value={`${!editEnabled && sliderValue === maxValue ? 'All In' : sliderValue}`}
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
                    step={1}
                    handleSize={25}
                    barWidth={6}
                    snapping={true}
                    value={sliderValue}
                    containerStyle={styles.Slider}
                    onValueChange={setSliderValue}
                  />
                  <View style={styles.SliderButtonContainer}>
                    <Button
                      title="+"
                      containerStyle={{ borderRadius: 0 }}
                      buttonStyle={styles.SliderButton}
                      titleStyle={styles.SliderButtonText}
                      onPress={onSliderIncreasePress}
                    />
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
                  title="All In"
                  containerStyle={{ width: '100%' }}
                  buttonStyle={styles.ButtonRaise}
                  titleStyle={styles.ButtonTitle}
                  onPress={onAllInPress}
                />
              </View>
            </View>
          ) : (
            <View style={styles.ButtonContainer}>
              <Button
                title="Fold"
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonFold}
                titleStyle={styles.ButtonTitle}
                onPress={onFoldPress}
              />
              <Button
                title={`Call ${callValue}`}
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonCall}
                titleStyle={styles.ButtonTitle}
                onPress={onCallPress}
              />
              <Button
                title="Raise"
                containerStyle={styles.ButtonCommon}
                buttonStyle={styles.ButtonRaise}
                titleStyle={styles.ButtonTitle}
                onPress={onRaisePress}
              />
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
    </SwipeModal>
  )
})
