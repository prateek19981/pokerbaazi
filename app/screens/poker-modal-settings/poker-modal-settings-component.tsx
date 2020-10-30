import { styles } from './poker-modal-settings.styles'
import { FlatList, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native'
import { RangeSlider, SwipeModal, Switch } from '@components'
import { colors } from '@theme'
import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { useStores } from '@models'

const initialListSwitchItems = [
  { title: 'Show Hand Strength', isSelected: false },
  { title: 'Show Stack in BB', isSelected: false },
  { title: 'Show Rounded Chip Stack', isSelected: false },
  { title: 'Auto Table Switching', isSelected: false },
  { title: 'Muck Hand', isSelected: false },
  { title: 'Sounds', isSelected: false },
  { title: 'Vibration', isSelected: false },
]

const initialPreFlops = [
  { label: '2BB', value: 2, isSelected: true },
  { label: '3BB', value: 3, isSelected: false },
  { label: '6BB', value: 6, isSelected: false },
]

const initialPostFlops = [
  { label: '20%', value: 20, isSelected: true },
  { label: '50%', value: 50, isSelected: false },
  { label: '75%', value: 75, isSelected: false },
]

interface PokerModalSettingsProps {}

export const PokerModalSettingsComponent = memo(
  forwardRef((props: PokerModalSettingsProps, ref) => {
    const store = useStores()

    const listSwitchItems = useRef<Array<any>>(initialListSwitchItems).current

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
    const switchContainerRefs = useRef<Array<TouchableOpacity>>([]).current

    useImperativeHandle(ref, () => ({
      show: settingsRef.current.show,
      hide: settingsRef.current.hide,
    }))

    const setValue = (index, value) => {
      listSwitchItems[index].isSelected = value
      Vibration.vibrate(200)
      switchRefs[index].setValue(value)
      // switchRefs[index]._nativeSwitchRef.setNativeProps({ value: value })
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

    const setSliderValue = (value, items, identifier) => {
      if (identifier === 'preFlop') {
        preFlopList.current = items.map((item, index) => {
          if (item.isSelected) {
            preFlopInputRef[index].setNativeProps({ text: `${item.value}BB` })
            return { ...item, value }
          } else return item
        })
      } else {
        postFlopList.current = items.map((item, index) => {
          if (item.isSelected) {
            postFlopInputRef[index].setNativeProps({ text: `${item.value}%` })
            return { ...item, value }
          } else return item
        })
      }
    }

    const getSliderValue = items => {
      const selectedItem = items.find(item => item.isSelected === true)
      return selectedItem.value
    }

    useEffect(() => {
      store.PokerModals.getPokerTableSettings.loadTableSettings().then(data => {
        if (data && data.listSwitchItems) {
          data.listSwitchItems.forEach((ele, index) => {
            listSwitchItems[index] = ele
            switchRefs[index].setValue(ele.isSelected)
          })

          preFlopList.current = data.preFlop
          postFlopList.current = data.postFlop
        }

        preFlopList.current.forEach((item, index) => {
          if (item.isSelected) {
            preFlopSliderRef.current.setValue(item.value)
          }
          preFlopInputRef[index].setNativeProps({ text: `${item.value}BB` })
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
      })
    }, [store.PokerModals.getPokerTableSettings])

    const saveModalSettings = async () => {
      const tableSettings = { listSwitchItems, preFlop: preFlopList.current, postFlop: postFlopList.current }
      await store.PokerModals.getPokerTableSettings.saveTableSettings(tableSettings)
    }

    const _renderListItem = ({ item, index }) => {
      return (
        <TouchableOpacity
          ref={ref => {
            switchContainerRefs[index] = ref
          }}
          style={styles.ItemContainer}
          activeOpacity={1}
          onPress={() => setValue(index, !listSwitchItems[index].isSelected)}
        >
          <Text style={styles.ItemText}>{item.title}</Text>
          <Switch
            disabled={true}
            ref={ref => {
              switchRefs[index] = ref
            }}
            style={styles.SwitchStyle}
          />
        </TouchableOpacity>
      )
    }

    return (
      <SwipeModal
        ref={settingsRef}
        onBackdropPress={async () => {
          await saveModalSettings()
          store.PokerModals.setShowTableSettings(false)
        }}
        onModalHide={async () => {
          await saveModalSettings()
          store.PokerModals.setShowTableSettings(false)
        }}
        showHeader={false}
        animationOffset={-300}
        containerStyle={styles.Modal}
      >
        {/* {console.log('Settings modal render')} */}
        <View style={styles.Container}>
          <View style={styles.HeaderContainer}>
            <View style={styles.Nodge} />
            <Text style={styles.HeaderText}>Table Settings</Text>
          </View>
          <View style={styles.ContentContainer}>
            <FlatList
              scrollEnabled={false}
              data={listSwitchItems}
              renderItem={_renderListItem}
              keyExtractor={(item, index) => index.toString()}
            />

            <Text style={styles.SepratorText}>Customised Raise Actions</Text>
          </View>

          <View style={styles.FooterContainer}>
            <Text style={styles.PreFlopText}> Preflop </Text>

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
              barWidth={10}
              snapping={true}
              inActiveColor={colors.palette.blue}
              activeColor={colors.palette.darkGrey}
              onValueChange={value => setSliderValue(value, preFlopList.current, 'preFlop')}
              debounceDelay={16}
            />
          </View>
          <View style={styles.FooterContainer}>
            <Text style={styles.PreFlopText}> Postflop </Text>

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
              sliderMax={100}
              step={5}
              inActiveColor={colors.palette.blue}
              activeColor={colors.palette.darkGrey}
              handleSize={20}
              barWidth={10}
              snapping={true}
              onValueChange={value => setSliderValue(value, postFlopList.current, 'postFlop')}
              debounceDelay={16}
            />
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
