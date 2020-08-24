import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { styles } from './table-modal-player-action.styles'
import { ModalTableSettingsProps } from './table-modal-player-action.props'
import { getTableSettingsAsync, saveTableSettingsAsync } from '@models'
import { Button } from 'react-native-elements'
import { UseCase } from '../../../storybook/views'

export const TableModalPlayerAction: React.FunctionComponent<ModalTableSettingsProps> = memo(props => {
  const { onCloseModal, visible } = props
  const [sliderVisible, setSliderVisible] = useState(false)
  const [sliderValue, setSliderValue] = useState(3)
  const callValue = 150
  const onFoldPress = () => {}
  const onCallPress = () => {}
  const onRaisePress = () => {}
  const onSliderIncreasePress = () => {
    if (sliderValue < 10) {
      setSliderValue(sliderValue + 1)
    }
  }
  const onSliderDecreasePress = () => {
    if (sliderValue > 0) {
      setSliderValue(sliderValue - 1)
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
              <View style={styles.SliderContainer}>
                <RangeSlider
                  activeColor={colors.palette.blue}
                  inActiveColor={colors.palette.grey36}
                  horizontal={false}
                  sliderMin={0}
                  sliderMax={10}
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
