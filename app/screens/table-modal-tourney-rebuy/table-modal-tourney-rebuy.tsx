import React, { FunctionComponent as Component, useCallback, useEffect, useState, memo, useRef } from 'react'
import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native'
import { styles } from './table-modal-tourney-rebuy.styles'
import { RangeSlider } from '../../../app/components/range-slider/range-slider'
import { debounce } from 'lodash'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import InfoIcon from './assets/InfoIcon.svg'
import Modal from 'react-native-modal'
import { colors } from '@theme'
import { CardView } from '../../components'
import { TableModalTourneyRebuyProps } from './table-modal-tourney-rebuy.props'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { hash } from '@utils'

// const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const chips = require('./assets/chips/chips.png')
const checkboxIcon = require('./assets/checkbox-icon.png')

const items = [
  {
    name: 'Auto Top-up',
    isActive: false,
  },
  {
    name: 'Auto Re-buy',
    isActive: false,
  },
]

const maxValue = 50000
const maxValueStr = '50000'
const minValue = 5000
const minValueStr = '5000'
const minBuyin = 100
const maxBuyin = 200

// Image.resolveAssetSource(sliderThumb)
export const TableModalTourneyRebuy: Component<TableModalTourneyRebuyProps> = memo(props => {
  const { balance = '24.52K', title = '(NLH)' } = props
  const [sliderContent, setSliderContent] = useState(minValueStr)
  const [progressPercents, setProgressPercents] = useState(0)
  const [itemsList, setActiveItems] = useState(items)
  const [isAutoTopup, setAutoTopup] = useState(false)
  const [isAutoReBuy, setAutoReBuy] = useState(false)
  const [tableId, setTableId] = useState<number>(0)

  const store = useStores()
  const navigation = useNavigation()
  const gameTable = useRef(null)

  const resetTimer = () => {
    setProgressPercents(0)
  }

  // const tableId = props.tableId
  // const table = store.GameTables.get(tableId)

  useEffect(() => {
    let timeout
    if (progressPercents / 5 < 20) {
      timeout = setTimeout(function() {
        setProgressPercents(prevState => prevState + 5)
      }, 1000)
    } else {
      setProgressPercents(0)
      props.visible && props.toggleModal()
    }

    return () => {
      clearTimeout(timeout)
    }
  }, [progressPercents])

  // @ts-ignore
  async function getTable(table) {
    let found
    for (let k = 0; k < table.length; k++) {
      const ele = table[k]
      if (ele.maxPlayersCount > ele.currentPlayersCount) {
        const tableConnectionId = await store.createGameTableConnection(
          ele.roomId,
          ele.tournamentId,
          +ele.serverId,
          ele.gameType,
        )
        const gameTable = store.GameTables.get(tableConnectionId.toString())
        for (let i = 0; i < ele.maxPlayersCount; i++) {
          found = true
          for (let j = 0; j < gameTable.seatInfoDataList.length; j++) {
            if (i === gameTable.seatInfoDataList[j].seatId) {
              found = false
              break
            }
          }
          if (found) {
            store.removeGameTableConnection(
              hash(`table-${ele.roomId}-${ele.tournamentId}-${Number(ele.serverId)}-${ele.gameType}`),
            )
            return { table: ele, seatIndex: i }
          }
        }
      }
    }
  }

  useEffect(() => {
    ;(async () => {
      try {
        await store.CashGameStore.groups.subscribe()
        if (!store.CashGameStore.groups.isLoading) {
          const group = store.CashGameStore.groups.filteredList[0]
          if (!store.CashGameStore.tables.isLoading) {
            await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
            const table = store.CashGameStore.tables.filteredList
            const tableDetails: any = await getTable(table)
            setTableId(tableDetails.seatIndex)
            console.log('tableDetails', tableDetails)
            const tableConnectionId = await store.createGameTableConnection(
              tableDetails.table.roomId,
              tableDetails.table.tournamentId,
              +tableDetails.table.serverId,
              tableDetails.table.gameType,
            )

            gameTable.current = store.GameTables.get(tableConnectionId.toString())
            await gameTable.current.reserveSeat(tableDetails.seatIndex, true)
          }
        }
      } catch (error) {
        console.error('Error at joinPlayerHandler: ', error)
      }
    })()
  }, [])

  const sliderReset = async () => {
    // console.log(table.balance)
    // console.log(itemsList[0].isActive, sliderContent)
    try {
      // await store.CashGameStore.groups.subscribe()
      // if (!store.CashGameStore.groups.isLoading) {
      //   const group = store.CashGameStore.groups.filteredList[0]
      //   if (!store.CashGameStore.tables.isLoading) {
      //     await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
      //     const table = store.CashGameStore.tables.filteredList
      //     const tableDetails: any = await getTable(table)
      //     const tableConnectionId = await store.createGameTableConnection(
      //       tableDetails.table.roomId,
      //       tableDetails.table.tournamentId,
      //       +tableDetails.table.serverId,
      //       tableDetails.table.gameType,
      //     )
      //     const gameTable = store.GameTables.get(tableConnectionId.toString())
      //     await gameTable.reserveSeat(tableDetails.seatIndex, true)
      //
      //   }
      // }

      await gameTable.current.joinGame(tableId, Number(sliderContent), itemsList[0].isActive)
    } catch (error) {
      console.error('Error at joinPlayerHandler: ', error)
    }
  }

  const setSliderValue = (value: number) => {
    setSliderContent(value + '')
  }

  const sliderValueHandler = useCallback(
    debounce((value: any) => setSliderValue(value), 200),
    [],
  )

  const updateActiveItems = index => {
    const copyList = [...itemsList]
    // console.log(index, itemsList[index].isActive)
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const changeText = (value: string | any | ((prevState: string) => string)) => {
    if (value.length < sliderContent.length || /^\d*$/.test(value)) {
      if (value >= maxValueStr) {
        setSliderContent(maxValueStr)
      } else {
        setSliderContent(value)
      }
    }
  }

  // @ts-ignore
  return (
    <Modal
      backdropColor={colors.palette.black90}
      useNativeDriver={false}
      isVisible={props.visible}
      backdropOpacity={1}
      backdropTransitionOutTiming={0}
      swipeDirection={['down']}
      scrollOffset={10}
      propagateSwipe={true}
      hideModalContentWhileAnimating={true}
      onSwipeComplete={() => {
        props.toggleModal()
      }}
      onBackdropPress={() => {
        props.toggleModal()
      }}
      style={styles.Modal}
    >
      <View style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <View style={styles.TitleContainer}>
            <Image source={chips} />
            <Text style={styles.Title}>
              {minBuyin}/{maxBuyin}
              {title}
            </Text>
          </View>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.AddCashProgressContainer}>
            <View style={styles.AddCashBalanceContainer}>
              <View style={styles.BalanceContainer}>
                <Text style={styles.Balance}>Balance : </Text>
                <Text style={[styles.Balance, styles.fs17]}>{balance}</Text>
              </View>
              <View style={styles.AddCashContainer}>
                <TouchableOpacity
                  activeOpacity={0.3}
                  style={styles.AddCashButton}
                  onPress={() => {
                    props.toggleModal()
                    navigation.navigate('CashierAddCash', { goBackRoute: 'Table Modals' })
                  }}
                >
                  <Text style={styles.SmallText}>ADD CASH</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <AnimatedCircularProgress
                rotation={0}
                size={40}
                width={2}
                fill={progressPercents}
                tintColor={colors.palette.blue06}
                backgroundColor={colors.palette.black}
              />
              <Text style={styles.ProgressNumber}>{progressPercents / 5}</Text>
            </View>
          </View>
          <View style={styles.TopUpContainer}>
            <Text style={styles.TopUpText}>Buy-in</Text>
            <TextInput
              style={styles.TopUpInput}
              onChangeText={text => changeText(text)}
              keyboardType="number-pad"
              maxLength={5}
              returnKeyType={'done'}
              value={sliderContent}
            />
          </View>
          <View style={styles.SliderContainer}>
            <RangeSlider
              horizontal={true}
              type={'value'}
              sliderMin={minValue}
              sliderMax={maxValue}
              step={maxBuyin}
              handleSize={20}
              barWidth={10}
              snapping={true}
              activeColor={colors.palette.black27}
              inActiveColor={colors.palette.yellow42}
              value={+sliderContent}
              onValueChange={(value: any) => {
                sliderValueHandler(value)
              }}
            />
            <View style={styles.BuyInLabelContainer}>
              <Text style={styles.BuyInLabel}>{minValue}</Text>
              <Text style={styles.BuyInLabel}>{maxValue}</Text>
            </View>
          </View>
          <View style={styles.AutoButtonContainer}>
            {itemsList.map((item, index) => {
              return (
                <CardView
                  isTouchable={true}
                  onPress={() => updateActiveItems(index)}
                  key={`item-${index}`}
                  style={[
                    styles.AutoButton,
                    item.isActive ? styles.AutoButtonShadow : null,
                    item.isActive ? styles.BorderColorActive : styles.BorderColorInActive,
                    item.isActive ? styles.BGActiveColor : styles.BGInActiveColor,
                  ]}
                >
                  <Image
                    style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                    source={checkboxIcon}
                  />
                  <Text style={styles.AutoButtonLabel}>{item.name}</Text>
                  <InfoIcon style={styles.InfoIcon} />
                </CardView>
              )
            })}
          </View>
          <View style={styles.TopUpButtonContainer}>
            <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={sliderReset}>
              <Text style={styles.TopUpButtonText}>Buy-in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
})
