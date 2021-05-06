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
import { ScrollView, TextInput } from 'react-native-gesture-handler'
import { translate } from '@translate'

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
  title: translate(`privateTable.createPrivateTableTitle`),
}

const sections: any = [
  {
    title: translate(`privateTable.gameType`),
    key: 'gameType',
    options: [
      { option: 'Texas Hold\'em', selected: true, gameType: 1 },
      { option: '4 PLO', selected: false, gameType: 2 },
      { option: '5 PLO', selected: false, gameType: 17 },
    ]
  },
  {
    title: translate(`privateTable.playerPerTable`),
    key: 'players',
    options: [
      { option: '4 Player', selected: false, players: 4 },
      { option: '6 Player', selected: true, players: 6 },
      { option: '8 Player', selected: false, players: 8 },
    ]
  },
  {
    title: translate(`privateTable.stakes`) + ':',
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
    title: translate(`privateTable.minBuyInBlindsUp`),
    key: 'minBuyIn',
    options: [
      { option: '10 BB', selected: false, minBuyIn: 10 },
      { option: '20 BB', selected: true, minBuyIn: 20 },
      { option: '30 BB', selected: false, minBuyIn: 30 },
      { option: '40 BB', selected: false, minBuyIn: 40 },
    ]
  },
  {
    title: translate(`privateTable.maxBuyInBlindsUp`),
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
  const rangeSliderRef = useRef(null)
  const pickerValueRef = useRef(null)
  const preIndexes = useRef({ gameType: 0, players: 1, minBuyIn: 1, maxBuyIn: 1 }).current
  const buttonsRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current
  const imagesRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current
  const btnTextRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current

  const { createPrivateTable, isCreateTableLoading } = store.HomePrivateGames
  const self = useRef({
    bigBlind: 2,
    smallBlind: 1,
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
      <ScrollView>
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
                      <TextInput
                        ref={pickerValueRef}
                        value={item.options[0]['label']}
                        style={styles.RnPicker}
                        editable={false}
                        underlineColorAndroid={null}
                      />
                      }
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
                      {
                        !item.slider && item?.options?.map((option, i) => {
                          return (
                            <TouchableOpacity
                              ref={ref => {
                                buttonsRef[item.key][i] = ref }}
                              onPress={() => {
                                handleChange(item.key, option[item.key], i) }}
                              key={`${i + index}`}
                              activeOpacity={0.5}
                              style={[
                                styles.CheckIconWrapper,
                                option.selected && styles.ActiveCheckIconWrapper
                              ]}
                            >
                              <Text ref={ref => { btnTextRef[item.key][i] = ref }} style={[styles.OptionText, option.selected && styles.ActiveOptionText]}>{option.option}</Text>
                              <CustomImage
                                ref={ref => {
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
              : <Text style={styles.JoinButtonText}>{translate(`privateTable.createPrivateTable`)}</Text>
            }
          </TouchableOpacity>
          <Text style={styles.InfoText} >{translate(`privateTable.createdTableValidHours`)}</Text>
        </CardView>
      </ScrollView>
    </View>
  )
})
