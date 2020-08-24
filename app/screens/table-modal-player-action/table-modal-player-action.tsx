import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { colors, fonts } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { styles } from './table-modal-player-action.styles'
import { ModalTableSettingsProps } from './table-modal-player-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync } from '@models'
import { Button, Input } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'

export const TableModalPlayerAction: React.FunctionComponent<ModalTableSettingsProps> = memo(props => {
  const { onCloseModal, visible } = props
  const [sliderVisible, setSliderVisible] = useState(false)
  const [sliderValue, setSliderValue] = useState(3)
  const callValue = 150
  const onFoldPress = () => {}
  const onCallPress = () => {}
  const onRaisePress = () => {}
  const maxValue = 10
  const minValue = 0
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
            <View style={styles.RaiseContainer}>
              <View style={styles.SliderTextContainer}>
                <Input
                  inputContainerStyle={styles.InputUnderline}
                  containerStyle={styles.InputContainer}
                  value={`${sliderValue === maxValue ? 'All In' : sliderValue}`}
                  inputStyle={styles.InputText}
                  onChangeText={onChangeText}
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
                title="Raise"
                containerStyle={{ width: '100%' }}
                buttonStyle={styles.ButtonRaise}
                titleStyle={styles.ButtonTitle}
                onPress={onRaisePress}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SwipeModal>
  )
})
