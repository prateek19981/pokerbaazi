import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { FlatList, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { RangeSlider, SwipeModal } from '@components'
import { styles } from './poker-modal-settings.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Storage } from '@utils'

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

export const PokerModalSettings: React.FunctionComponent = observer(() => {
  const saveEnabled = useRef(false)
  const store = useStores()
  const authDetails = store.AuthDetails

  const listSwitchItems = useRef<Array<any>>(initialListSwitchItems)

  // const [preFlop, setPreFlop] = useState(initialPreFlops)
  // const [postFlop, setPostFlop] = useState(initialPostFlops)

  const preFlopList = useRef(initialPreFlops)
  const preFlop = useRef<Array<TouchableOpacity>>([]).current
  const preFlopSliderRef = useRef(null)
  const preFlopInputRef = useRef<Array<TextInput>>([]).current

  const postFlopList = useRef(initialPostFlops)
  const postFlop = useRef<Array<TouchableOpacity>>([]).current
  const postFlopSliderRef = useRef(null)
  const postFlopInputRef = useRef<Array<TextInput>>([]).current

  const settingsRef = useRef(null)
  const switchRefs = useRef<Array<Switch>>([]).current

  const toggle = index => {
    const copyListSwitchItems = [...listSwitchItems.current]
    copyListSwitchItems[index].isSelected = !copyListSwitchItems[index].isSelected
    // setListSwitchItems(copyListSwitchItems)
    // console.log('listSwitchItems.current', JSON.stringify(listSwitchItems.current))
    // console.log('copyListSwitchItems', JSON.stringify(copyListSwitchItems))
    // console.log('copyListSwitchItems', JSON.stringify(flatListRef.current))
    listSwitchItems.current = copyListSwitchItems
    // console.log('', switchRefs[index]._nativeSwitchRef.setNativeProps({value: copyListSwitchItems[index].isSelected}), index)
    // @ts-ignore
    switchRefs[index]._nativeSwitchRef.setNativeProps({ value: copyListSwitchItems[index].isSelected })
    // flatListRef.current.setNativeProps([{ data: copyListSwitchItems }])
  }

  const setActiveButton = (index, items, identifier) => {
    const copyItems = items.map(item => {
      return { ...item, isSelected: false }
    })
    copyItems[index].isSelected = true

    copyItems.forEach((item, idx) => {
      const borderColor = item.isSelected ? colors.palette.blue : colors.palette.grey
      // method(copyItems)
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
    store.PokerModals.showTableSettings ? settingsRef.current.show() : settingsRef.current.hide()
  }, [store.PokerModals.showTableSettings])

  useEffect(() => {
    store.PokerModals.getPokerTableSettings.loadTableSettings().then(data => {
      if (data) {
        // setListSwitchItems(data.listSwitchItems)

        listSwitchItems.current = data.listSwitchItems
        data.listSwitchItems.forEach((ele, index) => {
          // console.log('', ele.isSelected)
          // console.log('switchRefs[index]._nativeSwitchRef', switchRefs[index]._nativeSwitchRef)
          // @ts-ignore
          switchRefs[index]._nativeSwitchRef.setNativeProps({ value: ele.isSelected })
        })

        preFlopList.current = data.preFlop
        data.preFlop.forEach((item, index) => {
          if (item.isSelected) {
            console.log('1', item.value, JSON.stringify(preFlopSliderRef.current))
            preFlopSliderRef.current.setValue(item.value)
          }
          preFlopInputRef[index].setNativeProps({ text: `${item.value}BB` })
        })

        postFlopList.current = data.postFlop
        data.postFlop.forEach((item, index) => {
          if (item.isSelected) {
            console.log('2', item.value)
            postFlopSliderRef.current.setValue(item.value)
          }
          postFlopInputRef[index].setNativeProps({ text: `${item.value}%` })
        })

        // setPostFlop(data.postFlop)
      }
    })
  }, [store.PokerModals.getPokerTableSettings])

  const saveModalSettings = async () => {
    const tableSettings = { listSwitchItems: listSwitchItems.current, preFlop: preFlopList.current, postFlop: postFlopList.current }
    await store.PokerModals.getPokerTableSettings.saveTableSettings(tableSettings)
  }

  const _renderListItem = ({ item, index }) => {
    return (
      <TouchableOpacity style={styles.ItemContainer} onPress={() => toggle(index)}>
        <Text style={styles.ItemText}>{item.title}</Text>
        <Switch
          pointerEvents={'none'}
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
      // isVisible={!!store.PokerModals.showTableSettings}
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
      <View style={styles.Container}>
        <View style={styles.HeaderContainer}>
          <View style={styles.Nodge} />
          <Text style={styles.HeaderText}>Table Settings</Text>
        </View>
        <View style={styles.ContentContainer}>
          <FlatList
            scrollEnabled={false}
            data={listSwitchItems.current}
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
                {/* {`${item.value}BB`}</TextInput> */}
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
            step={0.2}
            handleSize={20}
            barWidth={10}
            snapping={true}
            inActiveColor={colors.palette.blue}
            activeColor={colors.palette.darkGrey}
            // value={getSliderValue(preFlop)}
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
            // value={getSliderValue(postFlop)}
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
})
