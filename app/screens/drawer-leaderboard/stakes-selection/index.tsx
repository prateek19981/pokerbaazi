import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './index.styles'
import { useNavigation } from '@react-navigation/core'

import { CASH_LEADERBOARD_TABS, LEADERBOARD_TABS, STAKE_TYPES } from '@constants'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

import Profit1 from '../assets/profits_1.svg'
import Profit2 from '../assets/profits_2.svg'
import Profit3 from '../assets/profits_3.svg'
import Profit4 from '../assets/profits_4.svg'
import { StakeSelectionListingItem } from '../components/stakes-selection-list-item'
import { useStores } from '@models'
import { colors } from '@theme'

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

const tabs: any = [
  {
    name: STAKE_TYPES.MICRO,
    label: 'Micro',
    stake: 'Stakes-5/2,5/10',
    borderColor: colors.palette.redE10,
    gradient: [colors.palette.blackT90, colors.palette.redE10],
    image: 'image_profit_micro',
  },
  {
    name: STAKE_TYPES.LOW,
    label: 'Low',
    stake: 'Stakes-10/25,25/50',
    borderColor: colors.palette.blueDA1,
    gradient: [colors.palette.blueDA1, colors.palette.blue0DF],
    image: 'image_profit_low',
  },
  {
    name: STAKE_TYPES.MID,
    label: 'Mid',
    stake: 'Stakes-50/100,100/200',
    borderColor: colors.palette.purple6E0,
    gradient: [colors.palette.purple381, colors.palette.purple6E0, colors.palette.purpleEAA],
    image: 'image_profit_mid',
  },
  {
    name: STAKE_TYPES.HIGH,
    label: 'High',
    stake: 'Stakes-250/100',
    borderColor: colors.palette.yellow700,
    gradient: [colors.palette.yellow700, colors.palette.yellow97A, colors.palette.yellow700],
    image: 'image_profit_high',
  },
]

export const StakesSelection: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const store = useStores()
  const { filterDetails, filteredStakes } = store.LeaderboardStore

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  const onTabPress = (stake) => {
    // console.log(filterDetails)
    const filters = {
      ...filterDetails.filterData,
      // all: false,
      gameTypeTexas: route.params?.gameType === CASH_LEADERBOARD_TABS.holdem.name,
      gameTypePlo: route.params?.gameType === CASH_LEADERBOARD_TABS.plo.name,
      blindsMicro: stake.name === STAKE_TYPES.MICRO,
      blindsLow: stake.name === STAKE_TYPES.LOW,
      blindsMid: stake.name === STAKE_TYPES.MID,
      blindsHigh: stake.name === STAKE_TYPES.HIGH,
      promotionType: '',
      activeIndex: 0,
    }

    store.LeaderboardStore.filterDetails.applyFilter(filters)

    let headerTitle = route.params?.gameType === CASH_LEADERBOARD_TABS.holdem.name ? `Hold'em -` : `PLO -`
    tabs.forEach((item, index) => {
      if (item.name === stake.name) {
        headerTitle = headerTitle + tabs[index].label
      }
    })

    navigation.navigate('CashLeaderboardListing', { title: headerTitle, promotionType: 'TestType', selectedPromotionIndex: 0 })
  }

  console.log("STAKES SELECTION : ", filteredStakes)

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Stakes Selection'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      {tabs.map((item) => (
        filteredStakes[item.name] && <StakeSelectionListingItem key={item.name} tab={item} onPress={() => onTabPress(item)} />
      ))}
    </View>
  )
}
