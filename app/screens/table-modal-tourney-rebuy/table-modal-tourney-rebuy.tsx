import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-tourney-rebuy.styles'
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors, Icon } from '@theme'
import { CardView } from '../../components'
import { TableModalTourneyRebuyProps } from './table-modal-tourney-rebuy.props'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { hash } from '@utils'
import { observer } from 'mobx-react-lite'

const chips = require('./assets/chips.png')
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

export const TableModalTourneyRebuy: Component<TableModalTourneyRebuyProps> = memo(
  observer(props => {
    const { visible, onCloseModal, balance = '24.52K', title = '(NLH)' } = props
    const [sliderContent, setSliderContent] = useState('0')
    const [progressPercents, setProgressPercents] = useState(100)
    const [itemsList, setActiveItems] = useState(items)
    const [isAutoTopup, setAutoTopup] = useState(false)
    const [isAutoReBuy, setAutoReBuy] = useState(false)
    const [tableId, setTableId] = useState<number>(0)
    const [smallBlinds, setSmallBlinds] = useState<number>(0)
    const [bigBlinds, setBigBlinds] = useState<number>(0)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [buyIn, setBuyIn] = useState({ min: 0, max: 1 })
    const reserveTimer = useRef(15)

    const store = useStores()
    const navigation = useNavigation()
    const gameTable = useRef(null)
    const userInfo = store.UserInfoStore

    const resetTimer = () => {
      setProgressPercents(0)
    }

    useEffect(() => {
      let timeout
      if (!isLoading && visible) {
        if (progressPercents / 5 > 0) {
          timeout = setTimeout(function() {
            setProgressPercents(prevState => prevState - 5)
          }, 1000)
        } else {
          // setProgressPercents(100)
          onCloseModal && onCloseModal()
        }
      }
      return () => {
        clearTimeout(timeout)
        if (!visible) setProgressPercents(100)
      }
    }, [isLoading, progressPercents, visible])

    const getTable = async table => {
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
          if (tableConnectionId) {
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
                gameTable && store.removeGameTableConnection(gameTable.identifier)
                return { table: ele, seatIndex: i }
              }
            }
          }
        }
      }
      return null
    }

    useEffect(() => {
      (async () => {
        if (visible) {
          try {
            await store.CashGameStore.groups.subscribe()
            if (!store.CashGameStore.groups.isLoading) {
              const group = store.CashGameStore.groups.filteredList[0]
              if (!store.CashGameStore.tables.isLoading) {
                await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
                const table = store.CashGameStore.tables.filteredList
                const tableDetails: any = await getTable(table)
                setTableId(tableDetails.seatIndex)
                setBigBlinds(tableDetails.table.bigBlind)
                setSmallBlinds(tableDetails.table.smallBlind)
                const tableConnectionId = await store.createGameTableConnection(
                  tableDetails.table.roomId,
                  tableDetails.table.tournamentId,
                  +tableDetails.table.serverId,
                  tableDetails.table.gameType,
                )
                if (tableConnectionId) {
                  gameTable.current = store.GameTables.get(tableConnectionId.toString())
                  await gameTable.current.reserveSeat(tableDetails.seatIndex, true)

                  setBuyIn({ min: gameTable.current.minBuyIn, max: gameTable.current.maxBuyIn })
                  reserveTimer.current = gameTable.current.reserveTimer
                  setIsLoading(false)
                }
              }
            }
          } catch (error) {
            console.error('Error at joinPlayerHandler: ', error)
          }
        }
      })()
    }, [visible])

    useEffect(() => {
      return () => {
        gameTable.current && store.removeGameTableConnection(gameTable.current.identifier)
      }
    }, [])

    const sliderReset = async () => {
      try {
        await gameTable.current.joinGame(tableId, +sliderContent, itemsList[1].isActive)
      } catch (error) {
        console.error('Error at joinPlayerHandler: ', error)
      }
    }

    const setSliderValue = (value: number) => {
      setSliderContent(value + '')
    }

    // const sliderValueHandler = useCallback(
    //   debounce((value: any) => setSliderValue(value), 200),
    //   [],
    // )

    const updateActiveItems = index => {
      const copyList = [...itemsList]
      copyList[index].isActive = !itemsList[index].isActive
      setActiveItems(copyList)
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      if (value.length < sliderContent.length || /^\d*$/.test(value)) {
        if (value >= gameTable.current.maxBuyIn + '') {
          setSliderContent(gameTable.current.maxBuyIn + '')
        } else {
          setSliderContent(value)
        }
      }
    }
    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View style={styles.Container}>
          {isLoading ? (
            <View style={[styles.Container, styles.LoaderContainer]}>
              <ActivityIndicator size="large"/>
            </View>
          ) : (
            <View>
              <View style={styles.Header}>
                <View style={styles.Nodge}/>
                <View style={styles.TitleContainer}>
                  <Image source={chips}/>
                  <Text style={styles.Title}>
                    {smallBlinds}/{bigBlinds}
                    {title}
                  </Text>
                </View>
              </View>
              <View style={styles.ContentContainer}>
                <View style={styles.AddCashProgressContainer}>
                  <View style={styles.AddCashBalanceContainer}>
                    <View style={styles.BalanceContainer}>
                      <Text style={styles.Balance}>Balance : </Text>
                      <Text style={[styles.Balance, styles.fs17]}>{userInfo.userBalance}</Text>
                    </View>
                    <View style={styles.AddCashContainer}>
                      <TouchableOpacity
                        activeOpacity={0.3}
                        style={styles.AddCashButton}
                        onPress={() => {
                          onCloseModal && onCloseModal()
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
                    sliderMin={buyIn.min}
                    sliderMax={buyIn.max}
                    step={bigBlinds}
                    handleSize={20}
                    barWidth={10}
                    snapping={true}
                    activeColor={colors.palette.black27}
                    inActiveColor={colors.palette.yellow42}
                    value={+sliderContent}
                    onValueChange={(value: any) => {
                      // sliderValueHandler(value)
                      setSliderValue(value)
                    }}
                    debounceDelay={50}
                  />
                  <View style={styles.BuyInLabelContainer}>
                    <Text style={styles.BuyInLabel}>{buyIn.min}</Text>
                    <Text style={styles.BuyInLabel}>{buyIn.max}</Text>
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
                          item.isActive ? styles.BorderColorActive : styles.BorderColorInActive,
                          item.isActive ? styles.BGActiveColor : styles.BGInActiveColor,
                        ]}
                      >
                        <Image
                          style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                          source={checkboxIcon}
                        />
                        <Text style={styles.AutoButtonLabel}>{item.name}</Text>
                        <Icon name={'info-icon-big'} color={colors.palette.white} size={20} style={styles.InfoIcon}/>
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
          )}
        </View>
      </SwipeModal>
    )
  }),
)
