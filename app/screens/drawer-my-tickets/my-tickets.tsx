import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { View, Text, FlatList, Animated, TouchableOpacity, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CardView, InfoButton, InternetError, LoadProgress, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import { styles } from '../drawer-my-tickets/my-tickets.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, Icon } from '@theme'
import Presets from './list-item.presets'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../../models"

const ANIMATION_DURATION = 250
const ScreenID = 'RealCashMyTransaction'

const ticketWorthIcon = require('./assets/cash-games-buy-in-icon.png')

export interface FilterButtonsProps {
  filters?: Array<string>
  filters1?: Array<string>
  toggleIcon?: boolean
  transactionTypeData?: any
}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = props => {
  const { filters = [], transactionTypeData } = props

  const buttons = filters.map(() => ({
    // eslint-disable-next-line
    check: useState(false),
    // eslint-disable-next-line
    value: useState(new Animated.Value(0))
  }))

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const _filterButton = filters.map(() => useRef(null))
  return useObserver(() => (
    <View style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, colors.palette.blue04],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            colors.palette.grey9E,
            buttons[index].check[1] && colors.palette.blue04,
          ],
        })
        const iconWidth = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4],
        })
        const iconOpacity = buttons[index].value[0]
        const iconScale = buttons[index].value[0]
        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }],
        }
        const handleFilterButtonPress = () => {
          // if (!buttons[index].check[0]) {
          //   transactionTypeData.setSelectedIndex(ScreenID, index + 1)
          // } else {
          //   transactionTypeData.setSelectedIndex(ScreenID, 0)
          // }
          buttons.map((item, i) => {
            if (i === index) {
              Animated.timing(buttons[index].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[index].check[0] ? 0 : 1,
              }).start()
              buttons[index].check[1](v => !v)
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0,
              }).start()
              buttons[i].check[1](v => false)
            }
          })
        }
        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={_filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon name={'header-cross-filled'} size={14} style={styles.TableRoundButton} color={colors.palette.blue04} />
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  ))
}

export interface MyTicketsProps {}

export const MyTickets: React.FunctionComponent<MyTicketsProps> = props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()
  let pullTimeoutValue
  const preset = 0
  // Pull in navigation via hook
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [refresh, setPullToRefresh] = useState(false)

  const transData = [{ ticketName: 'TICKETNAME1', ticketStatus: 'Expires in 2d 14 hrs', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketValue: '5.5K', ticketAvailality: 1 },
    { ticketName: 'TICKETNAME2', ticketStatus: 'Claimed', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketValue: '5.5K', ticketAvailality: 2 },
    { ticketName: 'TICKETNAME3', ticketStatus: 'Expired', ticketDescription: 'This is the ticket description. This could be as many characters. Need to display full description here. Could be 2-3 lines.', ticketValue: '5.5K', ticketAvailality: 0 }]

  const onRefresh = () => {
    setPullToRefresh(true)
    pullTimeoutValue = setTimeout(() => {
      setPullToRefresh(false)
    }, 2000)
  }

  useEffect(() => {
    const loadTimeoutValue = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => {
      clearTimeout(loadTimeoutValue)
      clearTimeout(pullTimeoutValue)
    }
  }, [])

  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView isTouchable={true} key={item.ticketName} style={styles.CardContainer} onPress={() => { navigation.navigate('MyTicketsDetails', { ticketName: item.ticketName, ticketValue: item.ticketValue, description: item.ticketDescription, ticketStatus: Presets[index].ticketStatus, ticketBackground: Presets[index].backgroundColor, ticketAvailable: item.ticketAvailality }) }}>
        <View style={styles.CardContent}>
          <Text style={styles.TicketName}>{item.ticketName}</Text>
          <View style={styles.TicketDescContainer}>
            <Text style={styles.TicketDesc} numberOfLines={2}>{item.ticketDescription}</Text>
            <View style={styles.ArrowWrapper}>
              <View
                style={styles.Arrow}
                hitSlop={styles.ArrowPosition}
                // onStartShouldSetResponder={onViewTapped}
              />
            </View>
          </View>
          <View style={styles.TicketWorthContainer}>
            <Text style={styles.TicketWorth}>Worth:</Text>
            <Image style={styles.TicketIcon}
              source={ticketWorthIcon}
            />
            <Text style={styles.TicketValue}>{item.ticketValue}</Text>
          </View>
        </View>
        <View style={[styles.TicketStatusContainer, { backgroundColor: Presets[index].backgroundColor }]}>
          <Text style={styles.TicketStatusText}>{Presets[index].ticketStatus}</Text>
        </View>
      </CardView>
    )
  }, [])

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'My Tickets'} />
      <FilterButtons filters={['Not Claimed', 'Claimed', 'Expired']} />
      {/* {isWalletTransactionLoading && ( */}
      {/*  <View style={styles.LoaderContainer}> */}
      {/*    <LoadProgress visible={isWalletTransactionLoading} /> */}
      {/*  </View> */}
      {/* )} */}
      {loading ? <LoadProgress visible={true} /> : <FlatList contentContainerStyle={styles.List}
        keyExtractor={(item, index) => item.ticketName}
        data={transData}
        renderItem={renderItem}
        onEndReachedThreshold={0.1}
        refreshing={refresh}
        onRefresh={onRefresh}
      />}
    </SafeAreaView>
  )
}
