import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState, useCallback } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from '../../components/tooltip/tooltip'
import { translate } from '../../i18n/translate'
import { IconHeader, InternetError } from '../../components'
import { colors, Icon } from '@theme'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { FreerollsTourneyList, Tabs } from './components'
import { styles } from './home-practice-games.styles'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { HomeCashGames as FreerollsGamesList } from '../home-cash-games/home-cash-games'
import { GameListType, LobbyType } from '../../models/constants'
import { useStores } from '@models'
import { Device } from '@utils'

const buttonActiveOpacity = 0.6

export interface HomePracticeGamesProps {
  route: {
    params: {
      tab?: string
    }
  }
}

const customProps = {
  title: 'Freerolls & Practice',
  dropDownHeight: 220,
  dropDownWidth: 230,
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'DrawerMyTickets',
    navigationParams: {}
  },
  {
    title: 'Registered Tourneys',
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LobbyType.practiceGame }
  },
  {
    title: 'Leaderboards',
    IconName: 'leader-boards',
    navigateTo: 'Leaderboards',
    navigationParams: {}
  },
  {
    title: 'Tutorial',
    IconName: 'leader-boards',
    navigateTo: '',
    navigationParams: {}
  },
  {
    title: 'How to play tournaments',
    IconName: 'leader-boards',
    navigateTo: '',
    navigationParams: {}
  },
]

const Tab = createMaterialTopTabNavigator()

export const HomePracticeGames: FunctionComponent<HomePracticeGamesProps> = props => {
  const navigation = useNavigation()
  const tooltipRef = useRef(null)
  const store = useStores()
  const { tab } = props.route?.params || { tab: 'FreerollsTourney' }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={buttonActiveOpacity}
          style={styles.DropDownItem}
          onPress={() => { navigateTo && navigation.navigate(navigateTo, navigationParams); tooltipRef.current.toggleTooltip() } }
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
        onPress={() => navigation.navigate('Cashier')}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}/>
      <Tooltip
        skipAndroidStatusBar={true}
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

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={() => {
          navigation.dispatch((state) => (
            CommonActions.reset({
              ...state,
              history: []
            })))
          navigation.navigate('LobbyNavigator')
        }}
      />
      <View style={styles.ListContainer}>
        <Tab.Navigator
          initialLayout={styles.InitialLayout}
          screenOptions={{
            tabBarStyle: styles.TabBarStyle,
            tabBarIndicatorStyle: styles.IndicatorStyle,
            tabBarActiveTintColor: colors.palette.blue04,
            tabBarInactiveTintColor: colors.palette.grey71,
            tabBarLabelStyle: styles.LabelStyle,
            tabBarIconStyle: styles.NavigatorIconStyle,
            tabBarPressColor: colors.palette.transparent,
          }}
          tabBar={ props => <Tabs {...props} />}
          initialRouteName={tab}
        >
          <Tab.Screen name={'TAB1'}>
            {props => (<FreerollsTourneyList {...props}/>)}
          </Tab.Screen>

          <Tab.Screen name={'TAB2'} initialParams={{ gameListType: GameListType.practiceGame }}>
            {props => (<FreerollsGamesList {...props} />)}
          </Tab.Screen>

        </Tab.Navigator>
      </View>
    </View>
  )
}
