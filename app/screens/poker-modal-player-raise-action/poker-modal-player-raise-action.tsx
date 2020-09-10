import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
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

export const PokerModalPlayerRaiseAction: React.FunctionComponent<PokerModalPlayerRaiseActionProps> = memo(
  forwardRef((props, ref) => {
    const { tableIndex, onCloseModal } = props
    const store = useStores()
    const gameTable = store.PokerTableMain.getOpenTable(tableIndex)
    const raiseStep = gameTable ? gameTable.bigBlind || 1 : 1
    const flopValue = gameTable ? gameTable.flopValue : 'preFlop'
    const [raiseValue, setRaiseValue] = useState(0)
    const [editEnabled, setEditEnabled] = useState(false)
    const fadeValue = useRef(new Animated.Value(1)).current
    const raiseData = useRef({ minValue: 0, maxValue: 0 }).current
    const [isVisible, setVisible] = useState(false)
    const [tableSettingsData, setTableSettingsData] = useState(null)

    const {
      loadTableSettings,
      getRaisePresetLabels,
      onRaisePresetPress,
      onSliderIncrease,
      onSliderDecrease,
    } = store.PokerModals.getPokerTableSettings
    const raisePresetLabels = getRaisePresetLabels(flopValue)

    const setData = useCallback(
      (minValue, maxValue) => {
        raiseData.minValue = minValue
        raiseData.maxValue = maxValue
        setRaiseValue(minValue)
      },
      [raiseData],
    )

    // const loadModalSettingsAsync = useCallback(async () => {
    //   try {
    //     const loadedModalSettingsData = await Storage.load(ASYNC_STORAGE_MODAL_SETTINGS, false)
    //     return loadedModalSettingsData || null
    //   } catch (e) {
    //     return null
    //   }
    // }, [])

    const start = useCallback(
      (show: boolean) => {
        setVisible(show)
        if (show) {
          store.PokerModals.getPokerTableSettings.loadTableSettings().then(data => {
            if (data) {
              const { preFlop, postFlop } = data
              setTableSettingsData({ preFlop, postFlop })
            }
          })
        }
      },
      [],
    )

    useImperativeHandle(ref, () => ({ start, setData }))

    const onRaiseRequest = async () => {
      // await gameTable.gameRaiseAction(raiseValue) // TODO : Uncomment after debugging
      start(false)
    }

    const onSliderIncreasePress = () => {
      if (raiseValue + raiseStep <= raiseData.maxValue) {
        setRaiseValue(raiseValue + raiseStep)
      }
    }
    const onSliderDecreasePress = () => {
      if (raiseValue - raiseStep >= raiseData.minValue) {
        setRaiseValue(raiseValue - raiseStep)
      }
    }

    const onAllInPress = () => {
      setRaiseValue(raiseData.maxValue)
    }

    const onDoublePress = () => {
      // store.PokerModals.getPokerTableSettings.onRaisePresetPress(preset, raisestep)
      setRaiseValue(raiseData.minValue * 2)
    }

    const onTwoAndHalfPress = () => {
      setRaiseValue(raiseData.minValue * 2.5)
    }

    const onTriplePress = () => {
      setRaiseValue(raiseData.minValue * 3)
    }

    const onChangeText = text => {
      const value = +text
      if (value >= raiseData.minValue && value <= raiseData.maxValue) {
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
            {raiseData.maxValue && raiseData.minValue ? (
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
                  {/* <Button */}
                  {/*  title={getButtonTitle(0, 2)} */}
                  {/*  containerStyle={styles.ButtonCommon} */}
                  {/*  buttonStyle={styles.ButtonRaiseCommon} */}
                  {/*  titleStyle={styles.TableButtonTitle} */}
                  {/*  onPress={onDoublePress} */}
                  {/* /> */}
                  {/* <Button */}
                  {/*  title={getButtonTitle(1, 2.5)} */}
                  {/*  containerStyle={styles.ButtonCommon} */}
                  {/*  buttonStyle={styles.ButtonRaiseCommon} */}
                  {/*  titleStyle={styles.TableButtonTitle} */}
                  {/*  onPress={onTwoAndHalfPress} */}
                  {/* /> */}
                  {/* <Button */}
                  {/*  title={getButtonTitle(2, 3)} */}
                  {/*  containerStyle={styles.ButtonCommon} */}
                  {/*  buttonStyle={styles.ButtonRaiseCommon} */}
                  {/*  titleStyle={styles.TableButtonTitle} */}
                  {/*  onPress={onTriplePress} */}
                  {/* /> */}
                </View>
                <View style={styles.RaiseContainer}>
                  <View style={styles.SliderTextContainer}>
                    <Input
                      inputContainerStyle={styles.InputUnderline}
                      containerStyle={styles.InputContainer}
                      value={`${!editEnabled && raiseValue === raiseData.maxValue ? 'All In' : raiseValue || 0}`}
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
                      sliderMin={raiseData.minValue}
                      sliderMax={raiseData.maxValue}
                      step={0.01}
                      handleSize={25}
                      barWidth={6}
                      snapping={true}
                      value={raiseValue}
                      containerStyle={styles.Slider}
                      onValueChange={setRaiseValue}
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
  }),
)
