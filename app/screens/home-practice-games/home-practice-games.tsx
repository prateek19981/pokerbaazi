import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState, useCallback } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from 'react-native-elements'
import { translate } from '../../i18n/translate'
import { IconHeader, InternetError } from '../../components'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/native'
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
    navigateTo: '',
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
  const { tab } = props.route?.params || { tab: 'TAB1' }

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
      <View style={styles.ListContainer}>
        <Tab.Navigator
          initialLayout={styles.InitialLayout}
          // lazy={false}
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
      {renderGoToPoker()}
    </View>
  )
}
