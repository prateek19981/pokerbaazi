import React, { useMemo, useEffect } from 'react'
import { Image, StatusBar, Text, TouchableOpacity, View, InteractionManager } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'
import { Header, Tooltip } from 'react-native-elements'
import { observer } from 'mobx-react-lite'

import { DetailsScreen, EntriesScreen, PrizeScreen, TablesScreen } from './screens'
import { useStores } from '../../models'

import styles from './tourneys-details-screen.styles'
import Presets from './tourneys-details-screen.presets'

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
  dropDownHeight: 112,
  dropDownWidth: 226,
}

const buttonActiveOpacity = 0.6

export interface CashGamesModalProps {
  route: {
    params: {
      item: {
        status: number
        tournamentId: number
        serverId: string
        gameType: number
        serverURL: string,
        name: string
      }
    }
  }
}

const getServerId = (serverId) => {
  const [first] = serverId.split('.')

  return +(first[first.length - 1])
}

export const TourneysDetailsScreen: React.FunctionComponent = observer(
  (props: CashGamesModalProps) => {
    const { item } = props.route.params

    const navigation = useNavigation()
    const store = useStores()

    const tourneyDetails = store.TourneyStore.tourneyDetails
    const getTourneyDetails = tourneyDetails.getTourneyDetails

    const buttonDetails = Presets[item.status] ? Presets[item.status] : Presets[3]

    useEffect(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        getTourneyDetails(
          item.tournamentId,
          getServerId(item.serverId),
          item.gameType,
          item.serverURL
        )
      })
      store.TourneyStore.tourney.getTourneyList()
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
              disabled={!tourneyDetails.satelliteCount}
              onPress={() => console.warn('navigation to Satellites')}
            >
              <View style={styles.SatellitesContainer}>
                <Image
                  source={satellitesIcon}
                  style={styles.satellitesIconStyle}
                />
                <Text style={styles.SatellitesText}>
                  {tourneyDetails.satelliteCount} satellites
                </Text>
              </View>
            </TouchableOpacity>
            <View style={[styles.ButtonTriggerTableContainer, { backgroundColor: buttonDetails.backgroundColor }]}>
              <TouchableOpacity
                activeOpacity={buttonActiveOpacity}
                style={styles.ButtonTriggerTable}
                onPress={() => navigation.navigate('BlindStructureModal')}
              >
                <Text style={styles.ButtonTriggerTableText}>
                  {buttonDetails.title}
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
          {tourneyDetails.description}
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
      <Text style={styles.TitleText} numberOfLines={1}>{item.name}</Text>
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
