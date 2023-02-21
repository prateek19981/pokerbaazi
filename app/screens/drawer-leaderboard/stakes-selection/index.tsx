import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './index.styles'
import { useNavigation } from '@react-navigation/core'

import { LEADERBOARD_TABS, STAKE_TYPES } from '@constants'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

import Profit1 from '../assets/profits_1.svg'
import Profit2 from '../assets/profits_2.svg'
import Profit3 from '../assets/profits_3.svg'
import Profit4 from '../assets/profits_4.svg'
import { StakeSelectionListingItem } from '../components/stakes-selection-list-item'
import { useStores } from '@models'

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
    borderColor: '#CE3E10',
    gradient: ['#000000', '#CE3E10', '#CE3E10', '#000000'],
    image: () => <Profit1 />,
  },
  {
    name: STAKE_TYPES.LOW,
    label: 'Low',
    stake: 'Stakes-10/25,25/50',
    borderColor: '#073DA1',
    gradient: ['#073DA1', '#2A80DF'],
    image: () => <Profit2 />,
  },
  {
    name: STAKE_TYPES.MID,
    label: 'Mid',
    stake: 'Stakes-50/100,100/200',
    borderColor: '#8026E0',
    gradient: ['#311381', '#8026E0', '#621EAA'],
    image: () => <Profit3 />,
  },
  {
    name: STAKE_TYPES.HIGH,
    label: 'High',
    stake: 'Stakes-250/100',
    borderColor: '#B56700',
    gradient: ['#B56700', '#FFD97A', '#B56700'],
    image: () => <Profit4 />,
  },
]

export const StakesSelection: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const store = useStores()
  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  const onTabPress = (stake) => {
    console.log(route.params)
    // const previousFilters = {
    //   gameTypeTexas: false,
    //   gameTypePlo: false,
    //   blindsMicro: false,
    //   blindsLow: false,
    //   blindsMid: true,
    //   blindsHigh: false,
    //   promotionType: '',
    //   activeIndex: 0,

    // }
    // store.LeaderboardStore.filterDetails.applyFilter(previousFilters)

    navigation.navigate('CashLeaderboardListing', { title: 'Test', promotionType: 'TestType', selectedPromotionIndex: 0 })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Stakes Selection'} onBackButtonPress={onBackButtonPress} />
      {tabs.map((item) => (
        <StakeSelectionListingItem tab={item} onPress={() => onTabPress(item)} />
      ))}
    </View>
  )
}
