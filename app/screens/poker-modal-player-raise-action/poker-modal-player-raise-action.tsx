import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef } from 'react'
import { Animated, StyleSheet, Text, TouchableWithoutFeedback, TouchableOpacity, View, Pressable } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { useObserver } from 'mobx-react-lite'
import { AudioPlayer } from '@utils'

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { table, onCloseModal } = props
    const store = useStores()
    const fadeValue = useRef(new Animated.Value(1)).current
    const raiseActionRef = useRef(null)
    const raiseLabelRef = useRef(null)

    const setData = useRef((minValue, maxValue) => {
      table.setRaiseLabelRange(minValue, maxValue)
      table.setRaiseValue(minValue)
    }).current

    const start = useRef((show: boolean) => {
      if (show) {
        raiseActionRef.current.show()
      } else {
        raiseActionRef.current.hide()
      }
    }).current

    const show = useRef(() => { start(true) }).current

    const hide = useRef(() => { start(false) }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    return useObserver(() => {
      const raiseStep = table.gameBigBlind || 1
      const { raiseValue, maxRaiseValue, minRaiseValue } = table
      const raisePresetLabels = store.PokerTables.getRaisePresetLabels()

      const onRaiseRequest = async () => {
        const raiseAmount = table.validateRaiseValue(raiseValue - table.currentBetAmount)
        await table.c.gameRaiseAction(raiseAmount)
        start(false)
      }

      const onAllInPress = () => {
        table.setRaiseValue(maxRaiseValue)
      }

      const onChangeText = (value) => {

        value = value.replace(/[^0-9]/g, '')
        value = value ? parseInt(value) : ''

        if (value && (value > maxRaiseValue || value === 'All In')) {
          table.setRaiseValue(maxRaiseValue)
        } else {
          table.setRaiseValue(value)
        }
      }

      const onSliderValueChange = (value) => {
        AudioPlayer.playSound('raiseBar').catch()
        table.setRaiseValue(table.getRaiseValueFromSliderValue(value))
      }

      return (
        <SwipeModal
          ref={raiseActionRef}
          enableSwipe={false}
          onBackdropPress={onCloseModal}
          animationOffset={50}
          showHeader={false}
          containerStyle={styles.Modal}
          animationDuration={50}
          inOutAnimation={'fade'}
          backdropColor={colors.transparent}
        >
          <View style={styles.SliderButtonContainer}>
            <Button
              TouchableComponent={TouchableOpacity}
              activeOpacity={1}
              title="+"
              containerStyle={{ borderRadius: 0 }}
              buttonStyle={styles.SliderButton}
              titleStyle={styles.SliderButtonText}
              onPress={table.onSliderIncrease}
            />
            <View style={styles.DividerContainer} />
            <Button
              TouchableComponent={TouchableOpacity}
              activeOpacity={1}
              title="-"
              containerStyle={{ borderRadius: 0 }}
              buttonStyle={styles.SliderButton}
              titleStyle={styles.SliderButtonText}
              onPress={table.onSliderDecrease}
            />
          </View>
          <TouchableWithoutFeedback onPress={onCloseModal}>
            <View style={styles.Container}>
              <View style={styles.ButtonContainer}>
                <View style={styles.RaiseMultipleContainer}>
                  {raisePresetLabels.map((label, index) => {
                    return (
                      <Button
                        key={label + index}
                        title={label}
                        containerStyle={styles.ButtonCommon}
                        buttonStyle={styles.ButtonRaiseCommon}
                        titleStyle={styles.TableButtonTitle}
                        onPress={() => table.onRaisePresetPress(index)}
                      />
                    )
                  })}
                </View>
                <View style={styles.RaiseContainer}>
                  <View style={styles.SliderTextContainer}>
                    <Input
                      ref={raiseLabelRef}
                      keyboardType={'number-pad'}
                      returnKeyType={'done'}
                      inputContainerStyle={styles.InputUnderline}
                      containerStyle={styles.InputContainer}
                      value={`${raiseValue === maxRaiseValue ? 'All In' : raiseValue}`}
                      inputStyle={styles.InputText}
                      onChangeText={onChangeText}
                      underlineColorAndroid={null}
                    />
                  </View>
                  <TouchableWithoutFeedback style={styles.SliderContainer}>
                    <View style={styles.SliderContainer}>
                      <RangeSlider
                        activeColor={colors.palette.blue}
                        inActiveColor={colors.palette.grey36}
                        horizontal={false}
                        sliderMin={0}
                        sliderMax={1000}
                        step={1}
                        handleSize={25}
                        barWidth={6}
                        snapping={true}
                        value={table.getRaiseSliderValue()}
                        containerStyle={styles.Slider}
                        onValueChange={onSliderValueChange}
                        debounceDelay={16}
                      />
                    </View>
                  </TouchableWithoutFeedback>
                  <Button
                    title="Raise"
                    containerStyle={styles.ButtonRaiseContainer}
                    buttonStyle={styles.ButtonRaise}
                    titleStyle={styles.TableButtonTitle}
                    onPress={onRaiseRequest}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </SwipeModal>
      )
    })
  }),
)
