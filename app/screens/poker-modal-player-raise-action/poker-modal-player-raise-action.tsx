import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, TouchableWithoutFeedback, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { observer } from 'mobx-react-lite'
import { Storage } from '@utils'

const ASYNC_STORAGE_MODAL_SETTINGS = 'ASYNC_STORAGE_MODAL_SETTINGS'

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> =
  observer(props => {
    const { tableIndex, tableSettingsData, visible, maxValue, minValue, duration, onCloseModal, onRaisePress } = props
    const store = useStores()
    const gameTable = store.PokerTableMain.OpenTables[tableIndex]
    const raiseStep = gameTable ? gameTable.bigBlind || 1 : 1
    const flopValue = gameTable ? gameTable.flopValue : 'preFlop'
    const [raiseValue, setRaiseValue] = useState(minValue)
    const [editEnabled, setEditEnabled] = useState(false)
    const fadeValue = useRef(new Animated.Value(1)).current

    useEffect(() => {
      setRaiseValue(minValue)
    }, [minValue, visible])
    useEffect(() => {
      if (maxValue && minValue === maxValue) setRaiseValue(maxValue)
    }, [minValue, maxValue])

    const onRaiseRequest = async () => {
      // await gameTable.gameRaiseAction(raiseValue) // TODO : Uncomment after debugging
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

    const getButtonTitle = (index, defaultTitle) => {
      if (tableSettingsData) {
        const { preFlop, postFlop } = tableSettingsData
        if (flopValue === 'preFlop') {
          return `${preFlop[index].value}BB`
        }
        return `${postFlop[index].value}%`
      }
      return `${defaultTitle}${flopValue === 'preFlop' ? 'BB' : '%'}`
    }

    return (
      <SwipeModal
        enableSwipe={false}
        isVisible={visible}
        onBackdropPress={onCloseModal}
        animationOffset={50}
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
                    title={getButtonTitle(0, 2)}
                    containerStyle={styles.ButtonCommon}
                    buttonStyle={styles.ButtonRaiseCommon}
                    titleStyle={styles.TableButtonTitle}
                    onPress={onDoublePress}
                  />
                  <Button
                    title={getButtonTitle(1, 2.5)}
                    containerStyle={styles.ButtonCommon}
                    buttonStyle={styles.ButtonRaiseCommon}
                    titleStyle={styles.TableButtonTitle}
                    onPress={onTwoAndHalfPress}
                  />
                  <Button
                    title={getButtonTitle(2, 3)}
                    containerStyle={styles.ButtonCommon}
                    buttonStyle={styles.ButtonRaiseCommon}
                    titleStyle={styles.TableButtonTitle}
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
                    titleStyle={styles.TableButtonTitle}
                    onPress={onRaiseRequest}
                  />
                </View>
              </Animated.View>
            ) : null}
          </Animated.View>
        </TouchableWithoutFeedback>
      </SwipeModal>
    )
  },
)
