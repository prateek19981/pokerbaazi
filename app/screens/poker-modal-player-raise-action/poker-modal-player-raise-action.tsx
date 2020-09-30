import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, TouchableWithoutFeedback, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-player-raise-action.styles'
import { PokerModalPlayerRaiseActionProps } from './poker-modal-player-raise-action.props'
import { useStores } from '@models'
import { Button, Input } from 'react-native-elements'
import { useObserver } from 'mobx-react-lite'
import { AudioPlayer, Storage } from '@utils'

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const store = useStores()
    const [editEnabled, setEditEnabled] = useState(false)
    const fadeValue = useRef(new Animated.Value(1)).current
    const raiseData = useRef({ min: 0, max: 1000 }).current
    const [isVisible, setVisible] = useState(false)
    const [tableSettingsData, setTableSettingsData] = useState(null)

    const { loadTableSettings, setRaiseValue } = store.PokerModals.getPokerTableSettings

    const setData = useRef((minValue, maxValue) => {
      raiseData.min = minValue
      raiseData.max = maxValue
      setRaiseValue(minValue)
    }).current

    const loadModalSettingsAsync = useCallback(async () => {
      try {
        const loadedModalSettingsData = await loadTableSettings()
        return loadedModalSettingsData || null
      } catch (e) {
        return null
      }
    }, [loadTableSettings])

    const start = useCallback((show: boolean) => {
      setVisible(show)
      if (show) {
        store.PokerModals.getPokerTableSettings.loadTableSettings().then(data => {
          if (data) {
            const { preFlop, postFlop } = data
            setTableSettingsData({ preFlop, postFlop })
          }
        })
      }
    }, [store.PokerModals.getPokerTableSettings])

    const show = useRef(() => {
      start(true)
    }).current

    const hide = useRef(() => {
      start(false)
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setData }))

    return useObserver(() => {
      const { tableIndex, onCloseModal } = props

      const gameTable = store.PokerTableMain.getTable(tableIndex)
      const raiseStep = gameTable ? gameTable.bigBlind || 1 : 1

      const {
        loadTableSettings,
        getRaisePresetLabels,
        onRaisePresetPress,
        onSliderIncrease,
        onSliderDecrease,
        setRaiseValue,
        raiseValue,
        getSliderValueFromRaiseValue,
        getRaiseValueFromSliderValue,
      } = store.PokerModals.getPokerTableSettings

      const raisePresetLabels = getRaisePresetLabels()

      const onRaiseRequest = async () => {
        await gameTable.gameRaiseAction(raiseValue)
        start(false)
      }

      const onAllInPress = () => {
        setRaiseValue(raiseData.max)
      }

      const onChangeText = text => {
        const value = +text
        if (value >= raiseData.min && value <= raiseData.max) {
          setRaiseValue(+text)
        }
      }

      const onSliderValueChange = value => {
        AudioPlayer.playSound('raiseBar').catch()
        setRaiseValue(getRaiseValueFromSliderValue(raiseData, value))
      }

      const onSliderIncreasePress = () => {
        if (raiseValue + raiseStep <= raiseData.max) {
          setRaiseValue(raiseValue + raiseStep)
        }
      }

      const onSliderDecreasePress = () => {
        if (raiseValue - raiseStep >= raiseData.min) {
          setRaiseValue(raiseValue - raiseStep)
        }
      }

      return (
        <SwipeModal
          enableSwipe={false}
          isVisible={isVisible}
          onBackdropPress={onCloseModal}
          animationOffset={50}
          showHeader={false}
          containerStyle={styles.Modal}
          animationDuration={50}
          inOutAnimation={'fade'}
          backdropColor={colors.transparent}
        >
          <TouchableWithoutFeedback onPress={onCloseModal}>
            <View>
              {raiseData.max && raiseData.min ? (
                <View style={styles.ButtonContainer}>
                  <View style={styles.RaiseMultipleContainer}>
                    {raisePresetLabels.map((label, index) => {
                      return (
                        <Button
                          key={label}
                          title={label}
                          containerStyle={styles.ButtonCommon}
                          buttonStyle={styles.ButtonRaiseCommon}
                          titleStyle={styles.TableButtonTitle}
                          onPress={() => onRaisePresetPress(index)}
                        />
                      )
                    })}
                  </View>
                  <View style={styles.RaiseContainer}>
                    <View style={styles.SliderTextContainer}>
                      <Input
                        inputContainerStyle={styles.InputUnderline}
                        containerStyle={styles.InputContainer}
                        value={`${!editEnabled && raiseValue === raiseData.max ? 'All In' : raiseValue || 0}`}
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
                        sliderMin={0}
                        sliderMax={1000}
                        step={0.01}
                        handleSize={25}
                        barWidth={6}
                        snapping={true}
                        value={getSliderValueFromRaiseValue(raiseData, raiseValue)}
                        containerStyle={styles.Slider}
                        onValueChange={onSliderValueChange}
                        debounceDelay={16}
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
                </View>
              ) : null}
            </View>
          </TouchableWithoutFeedback>
        </SwipeModal>
      )
    })
  })
)
