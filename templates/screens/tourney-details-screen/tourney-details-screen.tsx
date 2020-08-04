import React, { useEffect, useState } from 'react'
import { FlatList, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'

import { DetailsScreen, EntriesScreen, PrizeScreen, TablesScreen } from './screens'

import styles from './tourney-details-screen.styles'
import { colors } from '../../../app/theme'

import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'
import QuestionIcon from './assets/question-icon.svg'
import WalletIcon from './assets/wallet-icon.svg'
import Ellipsis from './assets/ellipsis.svg'
import BackIcon from './assets/back-icon.svg'
import InfoIcon from './assets/InfoIcon.svg'
import ArrowForwardIcon from './assets/Icon/ios-arrow-forward.svg'
import ArrowAboveIcon from './assets/Icon/arrow-above-icon.svg'

const buyInIcon = require('./assets/buyIn/buyIn.png')
const satellitesIcon = require('./assets/satellites.png')
const gameCardsIcon = require('./assets/game_cards.png')
const userIcon = require('./assets/user.png')
const gobletIcon = require('./assets/goblet.png')
const tablesIcon = require('./assets/tables.png')

const Tab = createMaterialTopTabNavigator()

const customProps = {
  title: 'The Summit: 15 Lac GTD',
  dropDownText: 'Win from an assured prize-pool of 30 LAC GTD. Winner gets a 4 nights trip to Goa.',
  arrowImg: BackIcon,
  headerIcon1: QuestionIcon,
  headerIcon2: WalletIcon,
  headerIcon3: Ellipsis,
  dropDownIcon1: MyTickets,
  dropDownIcon2: RegisteredTourneys,
  dropDownIcon3: LeaderBoards,
  dropDownText1: 'My Tickets',
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownHeight: 112,
  dropDownWidth: 226,
}

const buttonActiveOpacity = 0.6

export const TourneyDetails: React.FunctionComponent = () => {
  const [showTooltip, setTooltip] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [balanceCheckPopup, setBalanceCheckPopup] = useState(false)
  const [fontOpacity, setFontOpacity] = useState(false)

  const BUY_IN = 5.5
  const BALANCE = 4.5
  const navigation = useNavigation()

  const infoActionMethod = () => {
    setTooltip(true)
  }

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.ActionsContainer}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={infoActionMethod}
            style={styles.IconStyle}
            hitSlop={styles.HitSlop}
          >
            <InfoIcon/>
          </TouchableOpacity>
        </View>
      ),
    })
  })

  const DATA_TABLE = [
    { id: 1, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 2, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 3, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 4, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 5, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 6, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 7, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 8, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 9, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
    { id: 10, level: 1, blinds: '25/50', ante: 7, blindsUp: 10 },
  ]

  const renderIcon = source => <Image source={source} style={styles.LargeIcon}/>

  const renderBalanceCheckModal = () => (
    <View
      style={styles.WrapperPopup}
    >
      <View style={styles.NudgeContainer}>
        <View style={styles.Nudge}/>
      </View>

      <View style={styles.Container}>
        <Text style={styles.Title}>
          {BALANCE >= BUY_IN ? 'Are you sure you want to register?' : 'Insufficient balance'}
        </Text>

        <View style={styles.BalanceView}>
          <View style={styles.BuyInContainer}>
            <View style={styles.BuyInRow}>
              <Image
                style={styles.BuyInIconStyle}
                source={buyInIcon}
              />
              <Text style={styles.AmountText}>{BUY_IN}K</Text>
            </View>
            <Text style={styles.StaticText}>Buy in</Text>
          </View>

          <View style={styles.BalanceContainer}>
            <View style={styles.BalanceRow}>
              <Image
                style={styles.BuyInIconStyle}
                source={buyInIcon}
              />
              <Text style={styles.AmountText}>{BALANCE}K</Text>
            </View>
            <Text style={styles.StaticText}>Balance</Text>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={buttonActiveOpacity}
          style={styles.Button}
          onPress={() => console.warn('')}
        >
          <Text style={styles.ButtonText}>{BALANCE >= BUY_IN ? 'REGISTER' : 'ADD CASH'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )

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
              activeOpacity={1}
              style={styles.ButtonTriggerTable}
              onPressIn={() => setFontOpacity(true)}
              onPressOut={() => setFontOpacity(false)}
              onPress={() => setBalanceCheckPopup(true)}
            >
              <Text style={[styles.ButtonTriggerTableText, { opacity: fontOpacity ? buttonActiveOpacity : 1 }]}>
                Observe Table
              </Text>
              <ArrowForwardIcon
                height={16}
                width={16} color={colors.palette.white}
                style={{ opacity: fontOpacity ? buttonActiveOpacity : 1 }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }

  const showModalMethod = () => {
    setShowModal(true)
  }

  const renderTableItem = ({ item }) => (
    <View style={styles.TableItem}>
      <View style={styles.TableColumn}>
        <Text style={styles.TableColumnText}> {item.level}</Text>
      </View>
      <View style={styles.TableColumn}>
        <Text style={styles.TableColumnText}> {item.blinds}</Text>
      </View>
      <View style={styles.TableColumn}>
        <Text style={styles.TableColumnText}> {item.ante}</Text>
      </View>
      <View style={styles.TableColumn}>
        <Text style={styles.TableColumnText}> {item.blindsUp}</Text>
      </View>
    </View>
  )

  const renderTableHeader = () => (
    <View style={styles.TableHeader}>
      <View style={styles.TableColumn}>
        <Text style={styles.TableHeaderText}> Level</Text>
      </View>
      <View style={styles.TableColumn}>
        <Text style={styles.TableHeaderText}> Blinds </Text>
      </View>
      <View style={styles.TableColumn}>
        <Text style={styles.TableHeaderText}> Ante</Text>
      </View>
      <View style={styles.TableColumnWithIcon}>
        <Text style={styles.TableHeaderText}> Blinds Up</Text>
        <ArrowAboveIcon/>
      </View>
    </View>
  )

  const renderModal = () => (
    <View
      style={styles.ModalMainContainer}
    >
      <View style={styles.ModalCloseButtonContainer}>
        <View style={styles.ModalCloseHandleContainer}/>
      </View>
      <View style={styles.ModalContainer}>
        <View style={styles.ModalHeader}>
          <Text style={styles.ModalHeaderTitle}>Blind Structure</Text>
        </View>
        <FlatList
          contentContainerStyle={{}}
          data={DATA_TABLE}
          bounces={true}
          scrollEnabled={true}
          overScrollMode={'always'}
          renderItem={item => renderTableItem(item)}
          keyExtractor={item => String(item.id)}
          ListEmptyComponent={() => (
            <Text style={styles.ModalErrorText}>Error in loading data!</Text>
          )}
          ListHeaderComponent={renderTableHeader}
        />
      </View>
    </View>
  )

  return (
    <View style={styles.MainContentContainer}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={colors.palette.blue_04}/>
      <View
        style={styles.ModalStyle}
      >
        <View style={styles.TriangleTourneyDetailViewContainer}>
          <View style={styles.TriangleTourneyDetailView}/>
          <View
            style={[
              styles.DropDownParentTourneyDetailViewWithShadow,
              { height: customProps.dropDownHeight, width: customProps.dropDownWidth },
            ]}
          >
            <Text style={styles.TourneyDetailText}>{customProps.dropDownText}</Text>
          </View>
        </View>
      </View>
      <View style={styles.NavigatorContainer}>
        <Tab.Navigator
          initialLayout={styles.InitialLayout}
          tabBarOptions={{
            style: styles.TabBarStyle,
            indicatorStyle: styles.IndicatorStyle,
            showIcon: true,
            activeTintColor: colors.palette.blue_04,
            inactiveTintColor: colors.palette.grey_F5,
            labelStyle: styles.LabelStyle,
            iconStyle: styles.NavigatorIconStyle,
            pressColor: colors.palette.transparent,
          }}
        >
          <Tab.Screen
            options={{
              tabBarIcon: () => renderIcon(gameCardsIcon),
            }}
            name="Details"
          >
            {() => <DetailsScreen showModalMethod={() => showModalMethod}/>}
          </Tab.Screen>

          <Tab.Screen
            options={{
              tabBarIcon: () => renderIcon(userIcon),
            }}
            name="Entries"
            component={EntriesScreen}
          />
          <Tab.Screen
            options={{
              tabBarIcon: () => renderIcon(gobletIcon),
            }}
            name="Prize"
            component={PrizeScreen}
          />
          <Tab.Screen
            options={{
              tabBarIcon: () => renderIcon(tablesIcon),
            }}
            name="Tables"
            component={TablesScreen}
          />
        </Tab.Navigator>
      </View>
      {renderFooter()}
      {renderBalanceCheckModal()}
      {renderModal()}
    </View>
  )
}
