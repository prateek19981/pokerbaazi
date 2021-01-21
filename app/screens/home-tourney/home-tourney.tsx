import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '@components'
import { TourneyList } from '../../components/tourney-list/tourney-list'
import { styles } from './home-tourney.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'
import { useStores } from '@models'
import { Tabs } from './components'
import { LobbyType } from '../../models/constants'
import * as Haptics from 'expo-haptics'

const Tab = createMaterialTopTabNavigator()

export interface MainTourneyProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

const customProps = {
  title: 'Tournaments',
  arrowImg: 'header-back',
  headerIcon1: 'header-question',
  headerIcon2: 'header-wallet',
  headerIcon3: 'header-more',
  dropDownIcon1: 'my-tickets',
  dropDownIcon2: 'registered-tourneys',
  dropDownIcon3: 'leader-boards',
  dropDownIcon4: 'leader-boards',
  dropDownIcon5: 'leader-boards',
  dropDownText1: 'My Tickets',
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

const width = Device.screenWidth

export const HomeTourney: React.FunctionComponent<MainTourneyProps> = observer(props => {
  const store = useStores()
  const { tab } = props.route?.params || { tab: 'TAB1' }
  const {
    isLoading,
    filteredList,
    plsList,
    nlpList,
    satelliteList,
    fetch,
    subscribe,
    clearList,
  } = store.HomeTourneysList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const timer = useRef(null)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribe: null,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const onRefresh = useRef(async () => {
    try {
      setRefreshing(true)
      await fetch(LobbyType.tourney)
    } finally {
      setRefreshing(false)
    }
  }).current

  useEffect(() => {
    return () => {
      clearList()
    }
  }, [clearList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      self.unsubscribe = await subscribe(LobbyType.tourney)

      timer.current = setTimeout(() => {
        setMount(true)
      }, 200)

      const unsubscribeVibration = props.navigation.addListener('tabPress', e => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      })
      return unsubscribeVibration
    })

    return () => {
      task.cancel()
      clearTimeout(timer.current)
      if (self.unsubscribe) {
        self.unsubscribe()
      }
    }
  }, [self, subscribe, props.navigation])

  const isPlaceholderVisible = !isMount || isLoading

  const tabs = useCallback(() => [{
    name: 'TAB1',
    list: filteredList
  }, {
    name: 'TAB2',
    list: satelliteList
  }, {
    name: 'TAB3',
    list: nlpList
  }, {
    name: 'TAB4',
    list: plsList
  }],
  [filteredList, satelliteList, nlpList, plsList])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={customProps.title}
        showTitleDropDown
      />
      <Tab.Navigator
        lazy={true}
        initialLayout={{ width: width, height: 100 }}
        tabBar={props => <Tabs {...props} />}
        initialRouteName={tab}
      >
        {tabs().map(tab => (
          <Tab.Screen name={tab.name} key={tab.name}>
            {props => (
              <TourneyList
                tourneyList={tab.list.slice()}
                onRefresh={onRefresh}
                isRefreshing={isRefreshing}
                isPlaceholderVisible={isPlaceholderVisible}
              />
            )}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
    </View>
  )
})
