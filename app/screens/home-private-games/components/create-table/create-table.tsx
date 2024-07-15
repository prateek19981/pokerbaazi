import React, { useEffect, useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, Icon, Header, RangeSlider } from '@components'
import { images, ScrollView, TextInput } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { makeStyles } from './create-table.styles'

export interface CreateTableProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

const customProps = {
  title: translate(`privateTable.createPrivateTableTitle`),
}

const stakeKeys = ['slider', 'picker']

const getBlindsFromString = (blindString:string) => {
  const value = blindString.split('/')
  const smallBlind = Number(value[0])
  const bigBlind = Number(value[1])
  return { smallBlind, bigBlind }
}
export const HomePrivateGamesCreateTableModal: React.FunctionComponent<CreateTableProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const rangeSliderRef = useRef<any>(null)
  const pickerValueRef = useRef<TextInput>(null)

  const preIndexes = useRef({ gameType: 0, players: 1, minBuyIn: 1, maxBuyIn: 1 }).current
  const buttonsRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current
  const imagesRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current
  const btnTextRef = useRef({ gameType: [], players: [], minBuyIn: [], maxBuyIn: [] }).current

  const { isCreateTableLoading } = store.HomePrivateGamesStore
  const tableConfig = useRef({
    bigBlind: 1,
    smallBlind: 0.5,
    gameId: 1,
    maxBuyIn: 100,
    minBuyIn: 20,
    players: 6,
    gameType: 1
  }).current

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <CustomText style={styles.TitleText}>{customProps.title}</CustomText>
    </View>
  )

  const handleCreatePrivateTable = async () => {
    tableConfig.maxBuyIn = tableConfig.maxBuyIn * tableConfig.bigBlind
    tableConfig.minBuyIn = tableConfig.minBuyIn * tableConfig.bigBlind
    const res = await store.HomePrivateGamesStore.createPrivateTable(tableConfig)
    if (res) {
      navigation.goBack()
      const item = res.tables
      navigation.navigate('HomePrivateGamesShareTableModal', { item, created: true })
    }
  }

  const handleChange = (item: any, value: any, index: number) => {

    const key = item.key
    const type = item.type
    if (stakeKeys.includes(type)) {
      if (value) {
        pickerValueRef.current?.setNativeProps({ text: value })
        type === 'picker' && rangeSliderRef.current?.setValue(index)
        const { smallBlind, bigBlind } = getBlindsFromString(value)
        tableConfig.smallBlind = smallBlind
        tableConfig.bigBlind = bigBlind
      }
    } else {

      buttonsRef[key][preIndexes[key]].setNativeProps({ style: { borderColor: colors.palette.greyCAC } })

      imagesRef[key][preIndexes[key]].setNativeProps({ style: { display: 'none' } })

      btnTextRef[key][preIndexes[key]].setNativeProps({ style: { color: colors.palette.greyCAC } })

      btnTextRef[key][index].setNativeProps({ style: { color: isDark ? colors.palette.whiteEA : colors.palette.blue04 } })

      buttonsRef[key][index].setNativeProps({ style: { borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04 } })

      imagesRef[key][index].setNativeProps({ style: { display: 'flex' } })

      preIndexes[key] = index
    }
    tableConfig[key] = value
  }

  useEffect(() => {
    store.AppStaticConfigStore.privateTableConfig.createTableSections.forEach(item => {
      const selectedOption = item.options.find(option => option.selected) || item.options[0]
      if (item.key === 'blinds') {
        const { smallBlind, bigBlind } = getBlindsFromString(selectedOption.value)
        tableConfig.smallBlind = smallBlind
        tableConfig.bigBlind = bigBlind
      } else {
        tableConfig[item.key] = selectedOption.value
      }
    })

  }, [])

  return (
    <View style={styles.Container}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
      />
      <ScrollView>
        <CardView style={styles.CardView} >
          <View style={styles.ContentView} >
            {
              store.AppStaticConfigStore.privateTableConfig.createTableSections.map((item, index) => {
                const isSlider = item.type === 'slider'
                return (
                  <View key={index} style={styles.OptionView} >
                    <View style={styles.PickerWrapper} >
                      <CustomText style={styles.Title} >{item.title}</CustomText>
                      {
                        isSlider && (
                          <TextInput
                            ref={pickerValueRef}
                            value={item.options[0].label}
                            style={styles.RnPicker}
                            editable={false}
                            underlineColorAndroid={colors.palette.transparent}
                          />
                        )
                      }
                    </View>
                    {
                      isSlider && (
                        <>
                          <View style={styles.RangeSliderWrapper} >
                            <RangeSlider
                              ref={rangeSliderRef}
                              activeColor={colors.palette.white86}
                              inActiveColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
                              horizontal={true}
                              sliderMin={0}
                              sliderMax={item.options.length - 1}
                              step={1}
                              handleSize={29}
                              barWidth={6}
                              snapping={true}
                              onValueChange={(sliderIndex) => handleChange(item, item.options[sliderIndex].value, index)}
                              debounceDelay={0}
                            />
                          </View>
                          <View style={styles.sliderValuesWrapper} >
                            <CustomText style={styles.SliderValueText} >{item.minValue}</CustomText>
                            <CustomText style={styles.SliderValueText}>{item.maxValue}</CustomText>
                          </View>
                        </>
                      )
                    }
                    <View style={styles.OptionsWrapper} >
                      {
                        !isSlider && item?.options?.map((option, i) => {
                          return (
                            <CustomTouchableOpacity
                              ref={ref => { buttonsRef[item.key][i] = ref }}
                              onPress={() => handleChange(item, option.value, i)}
                              key={`${i + index}`}
                              style={[styles.CheckIconWrapper, option.selected && styles.ActiveCheckIconWrapper]}
                            >
                              <CustomText ref={ref => { btnTextRef[item.key][i] = ref }} style={[styles.OptionText, option.selected && styles.ActiveOptionText]}>
                                {option.label}
                              </CustomText>
                              <View style={styles.CheckedIconContainer}>
                                <CustomImage
                                  ref={ref => { imagesRef[item.key][i] = ref }}
                                  source={images['image_blue_tick']}
                                  tintColor={isDark ? colors.palette.white : colors.palette.blue04}
                                  style={[styles.CheckedIcon, option.selected ? styles.Active : styles.InActive]}
                                />
                              </View>
                            </CustomTouchableOpacity>
                          ) })
                      }
                    </View>
                  </View>
                )
              })
            }
          </View>
          <CustomPressable
            disabled={isCreateTableLoading}
            onPress={handleCreatePrivateTable}
            style={styles.JoinButton}
            animated={true}
          >
            {
              isCreateTableLoading
                ? <ActivityIndicator color={colors.palette.white} />
                : <CustomText style={styles.JoinButtonText}>{translate(`privateTable.createPrivateTable`)}</CustomText>
            }
          </CustomPressable>
          <CustomText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomText>
          <CustomText style={styles.InfoText} >{translate(`privateTable.createdTableValidHours`)}</CustomText>
        </CardView>
      </ScrollView>
    </View>
  )
})
