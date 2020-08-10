import React, { useMemo, useEffect, useRef } from 'react'
import { Image, StatusBar, Text, TouchableOpacity, View, InteractionManager } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'
import { Header, Tooltip } from 'react-native-elements'
import { observer } from 'mobx-react-lite'

import { Details, Entries, Prize, Tables } from './components'
import { useStores } from '../../models'

import { styles } from './main-tourney-details.styles'
import Presets from './main-tourney-details.presets'

import { colors } from '../../../app/theme'
import { IconHeader } from '../../components'

import ArrowForwardIcon from './assets/icon/ios-arrow-forward.svg'

const satellitesIcon = require('./assets/satellites.png')
const gameCardsIcon = require('./assets/game-cards.png')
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

export const MainTourneyDetails: React.FunctionComponent = observer(
  (props: CashGamesModalProps) => {
    const { item } = props.route.params

    const navigation = useNavigation()
    const store = useStores()
    const unsubscribe = useRef(null)

    const MainTourneyDetails = store.TourneyStore.MainTourneyDetails
    const subscribe = MainTourneyDetails.subscribe

    const buttonDetails = Presets[item.status] ? Presets[item.status] : Presets[3]

    useEffect(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        unsubscribe.current = subscribe(
          item.tournamentId,
          getServerId(item.serverId),
          item.gameType,
          item.serverURL
        )
      })

      return () => {
        task.cancel()
        if (unsubscribe.current) {
          unsubscribe.current()
        }
      }
    }, [])

    const renderIcon = source => <Image source={source} style={styles.LargeIcon}/>

    const renderFooter = () => {
      return (
        <View style={styles.Footer}>
          <View style={styles.FooterContentContainer}>
            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              style={styles.SatellitesButton}
              disabled={!MainTourneyDetails.satelliteCount}
              onPress={() => console.warn('navigation to Satellites')}
            >
              <View style={styles.SatellitesContainer}>
                <Image
                  source={satellitesIcon}
                  style={styles.SatellitesIconStyle}
                />
                <Text style={styles.SatellitesText}>
                  {MainTourneyDetails.satelliteCount} satellites
                </Text>
              </View>
            </TouchableOpacity>
            <View style={[styles.ButtonTriggerTableContainer, { backgroundColor: buttonDetails.backgroundColor }]}>
              <TouchableOpacity
                activeOpacity={buttonActiveOpacity}
                style={styles.ButtonTriggerTable}
                onPress={() => navigation.navigate('MainTourneyBlindsModal')}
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
          {MainTourneyDetails.description}
        </Text>
      </View>
    )

    const getLeftComponent = () => (
      <IconHeader onPress={() => navigation.goBack()} icon="back" style={styles.IconBack} />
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
        <IconHeader icon="question" style={[styles.Icon, styles.IconQuestion]} />
      </Tooltip>
    )

    const getCenterComponent = () => (
      <Text style={styles.TitleText} numberOfLines={1}>{item.name}</Text>
    )

    const tabs = useMemo(() => ([{
      name: "Details",
      icon: gameCardsIcon,
      component: Details,
    }, {
      name: "Entries",
      icon: userIcon,
      component: Entries,
    }, {
      name: "Prize",
      icon: gobletIcon,
      component: Prize,
    }, {
      name: "Tables",
      icon: tablesIcon,
      component: Tables,
    }]), [])

    return (
      <View style={styles.MainContentContainer}>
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
