import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { IconHeader, InternetError, ScreenHeader } from '@components'
import { TourneyList } from '../../components/tourney-list/tourney-list'
import { styles } from './home-tourney.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'
import { useStores } from '@models'
import { Tabs } from './components'
import { LobbyType } from '../../models/constants'
import * as Haptics from 'expo-haptics'
import { colors, Icon } from '@theme'
import { Tooltip } from 'react-native-elements'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { URL } from '../static-screen-urls'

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
  dropDownHeight: 180,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'DrawerMyTickets',
    navigationParams: { uri: '' },
  },
  {
    title: 'Registered Tourneys',
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LobbyType.tourney, uri: '' },
  },
  {
    title: 'Leaderboards',
    IconName: 'leader-boards',
    navigateTo: 'TournamentLeaderboard',
    navigationParams: { uri: '' },
  },
  {
    title: 'How to play poker',
    IconName: 'leader-boards',
    navigateTo: 'BrowserView',
    navigationParams: { uri: URL.HOW_TO_PLAY_POKER },
  }
]

const buttonActiveOpacity = 0.6

const width = Device.screenWidth

export const HomeTourney: React.FunctionComponent<MainTourneyProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const tooltipRef = useRef(null)
  const { tab } = props.route?.params || { tab: 'TAB1' }
  const { isLoading, isFailed, filteredList, plsList, nlpList, satelliteList } = store.HomeTourneysList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isDataFetched, setDataFetched] = useState(false)

  const unsubscribeVibration = useRef(null)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribe: null,
    unsubscribeVibration: null
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const fetchData = useRef(async() => {
    await store.HomeTourneysList.fetch(LobbyType.tourney)
  }).current

  const getTourneyList = useRef(async () => {
    try {
      setRefreshing(true)
      await fetchData()
    } finally {
      setRefreshing(false)
    }
  }).current

  const openCashier = useRef(() => { navigation.navigate('Cashier') }).current

  useFocusEffect(useCallback(() => {
    if (store.isLobbyConnected) {
      InteractionManager.runAfterInteractions(async () => {
        self.unsubscribe = await store.HomeTourneysList.subscribe(LobbyType.tourney)
        setDataFetched(true)
        self.unsubscribeVibration = props.navigation.addListener('tabPress', e => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
        })
      })
    }
    return () => {
      setDataFetched(false)
      self.unsubscribe && self.unsubscribe()
    }
  }, [store.isLobbyConnected]))

  useEffect(() => {
    (async () => { if (isDataFetched && store.isLobbyConnected) { await getTourneyList() } })()
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeTourneysList.clearList()
      self.unsubscribe && self.unsubscribe()
      self.unsubscribeVibration && self.unsubscribeVibration()
    }
  }, [])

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

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity key={`key-${index}`}
          activeOpacity={buttonActiveOpacity}
          style={styles.DropDownItem}
          onPress={() => {
            navigateTo &&
            navigation.navigate(navigateTo, { title, ...navigationParams })
            tooltipRef.current.toggleTooltip()
          }}
        >
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <>
      <IconHeader icon="header-wallet"
        color={colors.palette.white}
        onPress={openCashier}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}/>
      <Tooltip
        skipAndroidStatusBar={false}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}/>
      </Tooltip>
    </>
  )

  const openGameTables = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null } })
    })
  }, [])

  const renderGoToPoker = () => {
    const numberOfTables = store.PokerTables.openTables.length
    return numberOfTables ? (
      <TouchableOpacity style={[styles.OpenTable, { bottom: 25 + (Device.insetBottom / 2) }]} onPress={openGameTables} activeOpacity={0.6}>
        <Text style={styles.OpenTableText}>{numberOfTables} Active Table{numberOfTables > 1 && 's'}</Text>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
      </TouchableOpacity>
    ) : null
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
      />
      <Tab.Navigator
        lazy={true}
        initialLayout={{ width: width, height: 100 }}
        tabBar={props => <Tabs {...props} />}
        initialRouteName={tab}
      >
        {
          tabs().map(tab => (
            <Tab.Screen name={tab.name} key={tab.name}>
              {props => (
                <>
                  {isFailed
                    ? <InternetError onPress={fetchData} />
                    : <TourneyList
                      tourneyList={tab.list.slice()}
                      onRefresh={getTourneyList}
                      isRefreshing={isRefreshing}
                      isPlaceholderVisible={!isDataFetched || isLoading}
                    />}
                </>
              )}
            </Tab.Screen>
          ))}
      </Tab.Navigator>
      {renderGoToPoker()}
    </View>
  )
})
