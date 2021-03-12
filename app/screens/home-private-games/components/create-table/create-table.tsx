import * as React from 'react'
import { useRef } from 'react'
import { View, TouchableOpacity, Text, ActivityIndicator, Pressable, Alert } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImage, RangeSlider, SwipeModal } from '@components'
import { styles } from './create-table.style'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { Header } from 'react-native-elements'
import { Device, images } from '@utils'
import RNPickerSelect from 'react-native-picker-select'
import { TextInput } from 'react-native-gesture-handler'

export interface CreateTableProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

const checkedIcon = images['image_blue_tick']
const customProps = {
  title: 'Create Private Table',
}

const sections = [
  {
    title: 'Game Type',
    key: 'gameType',
    options: [
      { option: 'Texas Hold\'em', selected: true, gameType: 1 },
      { option: '4 PLO', selected: false, gameType: 2 },
      { option: '5 PLO', selected: false, gameType: 17 },
    ]
  },
  {
    title: 'Player Per Table',
    key: 'players',
    options: [
      { option: '4 Player', selected: false, players: 4 },
      { option: '6 Player', selected: true, players: 6 },
      { option: '8 Player', selected: false, players: 8 },
    ]
  },
  {
    title: 'Stakes:',
    minValue: '1/2',
    maxValue: '500/1K',
    slider: true,
    key: { slider: 'slider', picker: 'picker' },
    options: [
      { label: '1/2', value: '1/2' },
      { label: '2/5', value: '2/5' },
      { label: '3/6', value: '3/6' },
      { label: '5/10', value: '5/10' },
      { label: '10/25', value: '10/25' },
      { label: '25/50', value: '25/50' },
      { label: '50/100', value: '50/100' },
      { label: '75/150', value: '75/150' },
      { label: '100/200', value: '100/200' },
      { label: '150/300', value: '150/300' },
      { label: '200/400', value: '200/400' },
      { label: '250/500', value: '250/500' },
      { label: '500/1K', value: '500/1000' },
    ]
  },
  {
    title: 'Min Buy-in (Big Blinds)',
    key: 'minBuyIn',
    options: [
      { option: '10 BB', selected: false, minBuyIn: 10 },
      { option: '20 BB', selected: true, minBuyIn: 20 },
      { option: '30 BB', selected: false, minBuyIn: 30 },
      { option: '40 BB', selected: false, minBuyIn: 40 },
    ]
  },
  {
    title: 'Max Buy-in (Big Blinds)',
    key: 'maxBuyIn',
    options: [
      { option: '50 BB', selected: false, maxBuyIn: 50 },
      { option: '100 BB', selected: true, maxBuyIn: 100 },
      { option: '150 BB', selected: false, maxBuyIn: 150 },
      { option: '200 BB', selected: false, maxBuyIn: 200 },
    ]
  },
]

const stakeKeys = ['slider', 'picker']

export const HomePrivateGamesCreateTableModal: React.FunctionComponent<CreateTableProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const rnPickerRef = useRef(null)
  const rangeSliderRef = useRef(null)
  const pickerValueRef = useRef(null)
  const modalRef = useRef(null)
  const preIndexes = useRef({ gameType: 0, players: 1, minBuyIn: 1, maxBuyIn: 1 }).current
  const buttonsRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current
  const imagesRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current
  const btnTextRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current

  const { createPrivateTable, isCreateTableLoading } = store.HomePrivateGames
  const self = useRef({
    bigBlind: 50,
    smallBlind: 25,
    gameId: 1,
    maxBuyIn: 100,
    minBuyIn: 20,
    players: 6,
    gameType: 1
  }).current

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{customProps.title}</Text>
    </View>
  )

  const handleCreatePrivateTable = async () => {
    self.maxBuyIn = self.maxBuyIn * self.bigBlind
    self.minBuyIn = self.minBuyIn * self.bigBlind
    const res = await createPrivateTable(self)
    if (res) {
      navigation.goBack()
      const item = res.tables
      navigation.navigate('HomePrivateGamesShareTableModal', { item, created: true })
    } else {
      Alert.alert('Info', 'You have already created maximum tables. Please delete the previous one and then continue.')
    }
  }

  const handleChange = (key: any, value: any, index: number) => {

    if (stakeKeys.includes(key)) {
      if (value) {
        pickerValueRef.current.setNativeProps({ text: value })
        key === 'picker' && rangeSliderRef.current.setValue(index)
        value = value.split('/')
        const smallBlind = Number(value[0])
        const bigBlind = Number(value[1])
        self.smallBlind = smallBlind
        self.bigBlind = bigBlind
      }
    } else {

      buttonsRef[key][preIndexes[key]].setNativeProps({ style: { borderColor: colors.palette.greyCAC } })

      imagesRef[key][preIndexes[key]].setNativeProps({ style: { display: 'none' } })

      btnTextRef[key][preIndexes[key]].setNativeProps({ style: { color: colors.palette.greyCAC } })

      btnTextRef[key][index].setNativeProps({ style: { color: colors.palette.blue04 } })

      buttonsRef[key][index].setNativeProps({ style: { borderColor: colors.palette.blue04 } })

      imagesRef[key][index].setNativeProps({ style: { display: 'flex' } })

      preIndexes[key] = index
    }
    self[key] = value
  }

  const hide = useRef(() => {
    modalRef.current.hide()
  }).current

  const show = useRef(() => {
    modalRef.current.show()
  }).current

  const pickerItems = sections[2].options

  return (
    <View style={styles.Container}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={{
          backgroundColor: colors.palette.blue04,
          paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
          height: Device.isAndroid ? (50 + Device.insetTop) : 60,
        }}
      />
      <SwipeModal
        ref={modalRef}
        animationOffset={0}
        onBackdropPress={hide}
        showHeader={false}
      >
        <View style={styles.AndroidPickerItemsContainer} >
          {
            // @ts-ignore
            sections[2].options.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.PickerItemWrapper}
                onPress={() => {
                  handleChange('picker', item.value, index + 1)
                  hide()
                }}
              >
                <Text style={styles.PickerLableText} >{item.label}</Text>
              </TouchableOpacity>
            ))
          }
        </View>
      </SwipeModal>
      <CardView style={styles.CardView} >
        <View style={styles.ContentView} >
          {
            sections.map((item, index) => {
              return (
                <View key={index} style={styles.OptionView} >
                  <View style={styles.PickerWrapper} >
                    <Text style={styles.Title} >
                      {item.title}
                    </Text>
                    {item.slider &&
                      <Pressable onPress={() => { Device.isAndroid ? show () : rnPickerRef.current.togglePicker(true) }}>
                        <View pointerEvents="none">
                          <TextInput
                            ref={pickerValueRef}
                            value={item.options[0]['label']}
                            style={styles.RnPicker}
                            editable={false}
                            underlineColorAndroid={null}
                          />
                        </View>
                      </Pressable>}
                    {item.slider &&
                      <RNPickerSelect
                        ref={rnPickerRef}
                        onValueChange={(value, index) => handleChange(item.key['picker'], value, index)}
                        // @ts-ignore
                        items={item.options}
                        style={{ inputIOS: { opacity: 0 }, inputAndroid: { opacity: 0 } }}
                      />}
                  </View>
                  {
                    item.slider &&
                    <>
                      <View style={styles.RangeSliderWrapper} >
                        <RangeSlider
                          ref={rangeSliderRef}
                          activeColor={colors.palette.white86}
                          inActiveColor={colors.palette.blue04}
                          horizontal={true}
                          sliderMin={1}
                          sliderMax={item.options.length}
                          step={1}
                          handleSize={29}
                          barWidth={6}
                          snapping={true}
                          onValueChange={(sliderIndex) => handleChange(item.key['slider'], item.options[sliderIndex - 1]['value'], index)}
                          debounceDelay={0}
                        />
                      </View>
                      <View style={styles.sliderValuesWrapper} >
                        <Text style={styles.SliderValueText} >{item.minValue}</Text>
                        <Text style={styles.SliderValueText}>{item.maxValue}</Text>
                      </View>
                    </>
                  }
                  <View style={styles.OptionsWrapper} >
                    {// @ts-ignore
                      !item.slider && item?.options?.map((option, i) => {
                        return (
                          <TouchableOpacity
                            ref={ref => { // @ts-ignore
                              buttonsRef[item.key][i] = ref }}
                            onPress={() => { // @ts-ignore
                              handleChange(item.key, option[item.key], i) }}
                            key={`${i + index}`}
                            activeOpacity={0.5}
                            style={[
                              styles.CheckIconWrapper,
                              option.selected && styles.ActiveCheckIconWrapper
                            ]}
                          >
                            {/* @ts-ignore */}
                            <Text ref={ref => { btnTextRef[item.key][i] = ref }} style={[styles.OptionText, option.selected && styles.ActiveOptionText]}>{option.option}</Text>
                            <CustomImage
                              ref={ref => { // @ts-ignore
                                imagesRef[item.key][i] = ref }}
                              source={checkedIcon}
                              style={[
                                styles.CheckedIcon,
                                option.selected ? styles.Active : styles.InActive
                              ]}
                            />
                          </TouchableOpacity>
                        ) })
                    }
                  </View>
                </View>
              )
            })
          }
        </View>
        <TouchableOpacity
          disabled={isCreateTableLoading}
          onPress={handleCreatePrivateTable}
          activeOpacity={0.5}
          style={styles.JoinButton}
        >
          {isCreateTableLoading
            ? <ActivityIndicator color={colors.palette.white} />
            : <Text style={styles.JoinButtonText}>CREATE PRIVATE TABLE</Text>
          }
        </TouchableOpacity>
        <Text style={styles.InfoText} >Private table created is valid for a period of 8 hours.</Text>
      </CardView>
    </View>
  )
})
