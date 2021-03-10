import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { initialListSwitchItems, initialPostFlops, initialPreFlops } from '../../models/poker-tables/poker-table-main'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { styles } from './poker-modal-settings.styles'
import { RangeSlider, SwipeModal, Switch } from '@components'

interface PokerModalSettingsProps { }

const ITEM_HEIGHT = 44

const PokerModalSettingsComponent = memo(
  forwardRef((props: PokerModalSettingsProps, ref) => {
    const store = useStores()

    const tableSettingsRef = useRef(null)

    const settingOptions = useRef<Array<{title: string, isSelected: boolean}>>(initialListSwitchItems).current

    const preFlopList = useRef(initialPreFlops)
    const preFlop = useRef<Array<TouchableOpacity>>([]).current
    const preFlopSliderRef = useRef(null)
    const preFlopInputRef = useRef<Array<TextInput>>([]).current

    const postFlopList = useRef(initialPostFlops)
    const postFlop = useRef<Array<TouchableOpacity>>([]).current
    const postFlopSliderRef = useRef(null)
    const postFlopInputRef = useRef<Array<TextInput>>([]).current

    const settingsRef = useRef(null)
    const switchRefs = useRef<Array<any>>([]).current

    useImperativeHandle(ref, () => ({
      show: settingsRef.current.show,
      hide: settingsRef.current.hide,
    }))

    const setValue = (index: number, value: boolean) => {
      settingOptions[index].isSelected = value
      switchRefs[index].setValue(value)
    }

    const setActiveButton = (index, items, identifier) => {
      const copyItems = items.map(item => {
        return { ...item, isSelected: false }
      })
      copyItems[index].isSelected = true

      copyItems.forEach((item, idx) => {
        const borderColor = item.isSelected ? colors.palette.blue : colors.palette.grey
        identifier === 'preFlop'
          ? preFlop[idx].setNativeProps({ style: { borderColor } })
          : postFlop[idx].setNativeProps({ style: { borderColor } })
      })
      if (identifier === 'preFlop') {
        preFlopSliderRef.current.setValue(copyItems[index].value)
        preFlopList.current = copyItems
      } else {
        postFlopSliderRef.current.setValue(copyItems[index].value)
        postFlopList.current = copyItems
      }
    }

    // FIXME: Do not use loop everytime we update value.
    const setSliderValue = (value, items, identifier) => {
      if (identifier === 'preFlop') {
        preFlopList.current = items.map((item, index) => {
          if (item.isSelected) {
            preFlopInputRef[index].setNativeProps({ text: `${value}X` })
            return { ...item, value }
          } else return item
        })
      } else {
        postFlopList.current = items.map((item, index) => {
          value = Math.ceil(value / 5) * 5
          if (item.isSelected) {
            postFlopInputRef[index].setNativeProps({ text: `${value}%` })
            return { ...item, value }
          } else return item
        })
      }
    }

    const getSliderValue = (items) => {
      const selectedItem = items.find(item => item.isSelected === true)
      return selectedItem.value
    }

    const handleTableSetting = useRef(() => {
      tableSettingsRef.current = store.PokerTables.pokerTableSettings.currentSettings
      if (tableSettingsRef.current) {
        if (tableSettingsRef.current.settingOptions) {
          tableSettingsRef.current.settingOptions.forEach((ele, index) => {
            settingOptions[index] = ele
            switchRefs[index].setValue(ele.isSelected, false)
          })

          preFlopList.current = tableSettingsRef.current.preFlop
          postFlopList.current = tableSettingsRef.current.postFlop
        }

        preFlopList.current.forEach((item, index) => {
          if (item.isSelected) {
            preFlopSliderRef.current.setValue(item.value)
          }
          preFlopInputRef[index].setNativeProps({ text: `${item.value}X` })
          if (item.isSelected)
            preFlop[index].setNativeProps({
              style: { borderColor: colors.palette.blue },
            })
          else preFlop[index].setNativeProps({
            style: { borderColor: colors.palette.grey },
          })
        })

        postFlopList.current.forEach((item, index) => {
          if (item.isSelected) {
            postFlopSliderRef.current.setValue(item.value)
          }
          postFlopInputRef[index].setNativeProps({ text: `${item.value}%` })
          if (item.isSelected)
            postFlop[index].setNativeProps({
              style: { borderColor: colors.palette.blue },
            })
          else postFlop[index].setNativeProps({
            style: { borderColor: colors.palette.grey },
          })
        })
      }
    }).current

    const saveModalSettings = async () => {
      const tableSettings = { settingOptions, preFlop: preFlopList.current, postFlop: postFlopList.current }
      await store.PokerTables.saveTableSettings(tableSettings)
    }

    const renderListItem = ({ item, index }) => {
      return (
        <TouchableOpacity
          style={styles.ItemContainer}
          activeOpacity={1}
          onPress={() => { !item.isDisabled && setValue(index, !settingOptions[index].isSelected) }}
        >
          <Text style={[styles.ItemText, item.isDisabled && { color: colors.palette.white86 }]}>{item.title}</Text>
          <Switch
            disabled={true}
            ref={ref => { switchRefs[index] = ref }}
            style={styles.SwitchStyle}
          />
        </TouchableOpacity>
      )
    }

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }

    const onModalHide = useRef(async () => {
      await saveModalSettings()
      store.PokerTables.setShowTableSettings(false)
    }).current

    return (
      <SwipeModal
        ref={settingsRef}
        onBackdropPress={onModalHide}
        onModalHide={onModalHide}
        showHeader={false}
        onModalOpening={handleTableSetting}
        animationOffset={-300}
        containerStyle={styles.Modal}
      >
        <View style={styles.Container}>
          <View style={styles.HeaderContainer}>
            <View style={styles.Nodge} />
            <Text style={styles.HeaderText}>Table Settings</Text>
          </View>
          <View style={styles.ContentContainer}>
            <FlatList
              keyExtractor={(item, index) => index.toString()}
              data={settingOptions}
              scrollEnabled={false}
              renderItem={renderListItem}
              getItemLayout={getItemLayout}
            />

            <Text style={styles.SepratorText}>Customised Raise Actions</Text>
          </View>

          <View style={styles.FooterContainer}>
            <Text style={styles.PreFlopText}> Raise </Text>

            <View style={styles.SliderButtonsContainer}>
              {preFlopList.current.map((item, index) => (
                <TouchableOpacity
                  ref={ref => {
                    preFlop[index] = ref
                  }}
                  activeOpacity={0.6}
                  key={`button-${index}`}
                  style={[
                    styles.ButtonContainer,
                    item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                  ]}
                  onPress={() => setActiveButton(index, preFlopList.current, 'preFlop')}
                >
                  <TextInput
                    ref={ref => {
                      preFlopInputRef[index] = ref
                    }}
                    style={styles.ButtonText}
                    pointerEvents={'none'}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.SliderContainer}>
            <RangeSlider
              ref={preFlopSliderRef}
              horizontal={true}
              type={'value'}
              sliderMin={2}
              sliderMax={6}
              step={0.1}
              handleSize={20}
              barWidth={5}
              snapping={true}
              inActiveColor={colors.palette.blue}
              activeColor={colors.palette.darkGrey}
              onValueChange={value => setSliderValue(value, preFlopList.current, 'preFlop')}
              debounceDelay={0}
            />
          </View>
          <View style={styles.FooterContainer}>
            <Text style={styles.PreFlopText}> Bet </Text>

            <View style={styles.SliderButtonsContainer}>
              {postFlopList.current.map((item, index) => (
                <TouchableOpacity
                  ref={ref => {
                    postFlop[index] = ref
                  }}
                  activeOpacity={0.6}
                  key={`button-${index}`}
                  style={[
                    styles.ButtonContainer,
                    item.isSelected ? styles.BorderActiveColor : styles.BorderInActiveColor,
                  ]}
                  onPress={() => setActiveButton(index, postFlopList.current, 'postFlop')}
                >
                  <TextInput
                    ref={ref => {
                      postFlopInputRef[index] = ref
                    }}
                    style={styles.ButtonText}
                    pointerEvents={'none'}
                    editable={false}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={[styles.SliderContainer, styles.SliderContainerBottom]}>
            <RangeSlider
              ref={postFlopSliderRef}
              horizontal={true}
              type={'value'}
              sliderMin={20}
              sliderMax={200}
              step={5}
              inActiveColor={colors.palette.blue}
              activeColor={colors.palette.darkGrey}
              handleSize={20}
              barWidth={5}
              snapping={true}
              onValueChange={value => setSliderValue(value, postFlopList.current, 'postFlop')}
              debounceDelay={0}
            />
          </View>
        </View>
      </SwipeModal>
    )
  }),
)

const PokerModalSettingsInternal: React.FunctionComponent = observer(() => {
  const store = useStores()
  const isVisible = store.PokerTables.showTableSettings.isVisible
  const settingsModalRef = useRef(null)

  useEffect(() => {
    if (settingsModalRef.current) isVisible ? settingsModalRef.current.show() : settingsModalRef.current.hide()
  }, [isVisible])

  return (
    <PokerModalSettingsComponent
      ref={settingsModalRef}
    />
  )
})

export const PokerModalSettings = memo(PokerModalSettingsInternal)
