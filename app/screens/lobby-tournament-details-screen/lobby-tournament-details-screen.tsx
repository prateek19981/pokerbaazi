import React, { useMemo, useEffect } from 'react'
import { Image, StatusBar, Text, TouchableOpacity, View, InteractionManager } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'
import { Header, Tooltip } from 'react-native-elements'
import { observer } from 'mobx-react-lite'

import { DetailsScreen, EntriesScreen, PrizeScreen, TablesScreen } from './screens'
import { useStores } from '../../models'

import styles from './lobby-tournament-details-screen.styles'
import { colors } from '../../../app/theme'
import { HeaderIcon } from '../../components'

import ArrowForwardIcon from './assets/Icon/ios-arrow-forward.svg'

const satellitesIcon = require('./assets/satellites.png')
const gameCardsIcon = require('./assets/game_cards.png')
const userIcon = require('./assets/user.png')
const gobletIcon = require('./assets/goblet.png')
const tablesIcon = require('./assets/tables.png')

const Tab = createMaterialTopTabNavigator()

const customProps = {
  title: 'The Summit: 15 Lac GTD',
  dropDownText: 'Win from an assured prize-pool of 30 LAC GTD. Winner gets a 4 nights trip to Goa.',
  dropDownHeight: 112,
  dropDownWidth: 226,
}

const buttonActiveOpacity = 0.6

export interface CashGamesModalProps {
  route: {
    params: {
      item?: any
      gameType?: number
    }
  }
}

const initItem = {
  roomId: 410560,
  parentTournamentId: 0,
  serverId: '2',
  lobbyId: 2,
  gameType: 2,
// id: tourney - 1501104726770633
// maxPlayers:1500
// name:Evening DST 3K GTD (RE)
// playerCount:60
// winAmount:3000
// startTime:1596722400000
// featured:false
// roomId:410560
// gameType:2
// buyIn:30
// regStartTime:1596636000000
// regEndTime:1596722400000
// serverURL:prodtour2.pokerbaazi.com:80
// serverId:prodtour2.pokerbaazi.com:80
// lobbyId:2
// gameId:1
// coinType:1
// status:8
// isRebuy:true
// isAddon:false
// multiDay:0
// bpt:false
// winTheButtons:false
// timerTournament:false
// parentTournamentId:0
// bountyTournament:false
}

export const LobbyTournamentDetailsScreen: React.FunctionComponent = observer(
  (props: CashGamesModalProps) => {
    // const { item } = props.route.params
    const item = initItem

    const navigation = useNavigation()
    const store = useStores()

    const getTourneyDetails = store.TourneyStore.tourneyDetails.getTourneyDetails
    // const getTourneyList = store.TourneyStore.tourney.getTourneyList

    useEffect(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        getTourneyDetails(
          item.roomId,
          item.parentTournamentId,
          item.serverId,
          item.gameType,
          item.lobbyId,
        )
        // getTourneyList()
      })

      return () => task.cancel()
    }, [])

    const renderIcon = source => <Image source={source} style={styles.LargeIcon}/>

    const renderFooter = () => {
      return (
        <View style={styles.Footer}>
          <View style={styles.FooterContentContainer}>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.SatellitesButton}
              onPress={() => console.warn('navigation to Satellites')}
            >
              <View style={styles.SatellitesContainer}>
                <Image
                  source={satellitesIcon}
                  style={styles.satellitesIconStyle}
                />
                <Text style={styles.SatellitesText}>5 satellites</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.ButtonTriggerTableContainer}>
              <TouchableOpacity
                activeOpacity={buttonActiveOpacity}
                style={styles.ButtonTriggerTable}
                onPress={() => console.warn('setBalanceCheckPopup')}
              >
                <Text style={styles.ButtonTriggerTableText}>
                Observe Table
                </Text>
                <ArrowForwardIcon
                  height={16}
                  width={16}
                  color={colors.palette.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )
    }

    const renderPopover = () => (
      <View style={styles.DropDownContentContainer}>
        <Text style={styles.TourneyDetailText}>
          {customProps.dropDownText}
        </Text>
      </View>
    )

    const getLeftComponent = () => (
      <HeaderIcon onPress={() => navigation.goBack()} icon="back" style={styles.IconBack} />
    )

    const getRightComponent = () => (
      <Tooltip
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <HeaderIcon icon="question" style={[styles.Icon, styles.IconQuestion]} />
      </Tooltip>
    )

    const getCenterComponent = () => (
      <Text style={styles.TitleText}>The Summit 30 LAC GTD</Text>
    )

    const tabs = useMemo(() => ([{
      name: "Details",
      icon: gameCardsIcon,
      component: DetailsScreen,
    }, {
      name: "Entries",
      icon: userIcon,
      component: EntriesScreen,
    }, {
      name: "Prize",
      icon: gobletIcon,
      component: PrizeScreen,
    }, {
      name: "Tables",
      icon: tablesIcon,
      component: TablesScreen,
    }]), [])

    return (
      <View style={styles.MainContentContainer}>
        <StatusBar barStyle="light-content" translucent={false} backgroundColor={colors.palette.blue04}/>
        <Header
          containerStyle={styles.Header}
          leftComponent={getLeftComponent()}
          centerComponent={getCenterComponent()}
          rightComponent={getRightComponent()}
        />
        <View style={styles.NavigatorContainer}>
          <Tab.Navigator
            initialLayout={styles.InitialLayout}
            tabBarOptions={{
              style: styles.TabBarStyle,
              indicatorStyle: styles.IndicatorStyle,
              showIcon: true,
              activeTintColor: colors.palette.blue04,
              inactiveTintColor: colors.palette.grey71,
              labelStyle: styles.LabelStyle,
              iconStyle: styles.NavigatorIconStyle,
              pressColor: colors.palette.transparent,
            }}
          >
            {tabs.map(({ icon, ...el }) => (
              <Tab.Screen
                key={el.name}
                options={{
                  tabBarIcon: () => renderIcon(icon),
                }}
                {...el}
              />
            ))}
          </Tab.Navigator>
        </View>
        {renderFooter()}
      </View>
    )
  })
