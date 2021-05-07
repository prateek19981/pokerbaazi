import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { Tooltip } from '../../components/tooltip/tooltip'
import { observer } from 'mobx-react-lite'

import { Details, Entries, Prize, Tables } from './components'
import { useStores } from '@models'

import { styles } from './home-tourney-details.styles'
import Presets from './home-tourney-details.presets'

import { colors, Icon } from '@theme'
import { CardView, GenericErrorLottie, IconHeader, ScreenHeader } from '../../components'
import { LoadProgress } from '../../components/load-progress/load-progress'

import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'
import { HomeTourneyDetailsModal } from './components/modal-screen/modal-screen'
import { translate } from '../../i18n'

const satellitesIcon = images['image_satellites']
const gameCardsIcon = images['image_game_cards']
const userIcon = images['image_user']
const gobletIcon = images['image_goblet']
const tablesIcon = images['image_tables']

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
        tourneyId: number
        serverId: string
        gameType: number
        serverUrl: string
        name: string
      }
    }
  }
}

export const HomeTourneyDetails: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { item } = props.route.params

  const navigation = useNavigation()
  const store = useStores()
  const unsubscribe = useRef(null)
  const commonModal = useRef(null)
  const tourneyDetailsModalRef = useRef(null)
  const unsubscribeBalance = useRef(null)

  const { personalInformation, resetLoadingProfileDetails } = store.UserStore

  const {
    tourneyStatus,
    buyIn,
    isLoading,
    isUserRegistered,
    setTourneyRegistration,
    tourneyStartTime,
    setLoading,
    description,
    joinMyTable,
    observeTable,
    getTourneyDetails,
    clearData,
    satelliteTourneyCount,
    ticketAvailable,
    tournmentCoinType,
    success
  } = store.HomeTourneysDetails

  const status = tourneyStatus
  const tournamentStatus = status
  let shouldShowTicketAvailability = false
  if ([1, 4].includes(tournamentStatus) && ticketAvailable) shouldShowTicketAvailability = true
  const { showTourneyLoader, setShowTourneyLoader } = store.HomeTourneysList
  const buttonDisabled = [0, 6, 7, 8, 10, 11, 12].includes(status)
  const buttonDetails = Presets[status]

  useFocusEffect(useCallback(() => {
    const userBalanceHandler = async() => {
      if (!unsubscribeBalance.current) {
        unsubscribeBalance.current = await store.AuthDetails.getUserBalance()
      }
    }
    userBalanceHandler().then()
    return () => {
      unsubscribeBalance.current && unsubscribeBalance.current()
    }
  }, []))

  useEffect(() => {
    // For immediately showing loader on tourney listing page when going back
    if (!showTourneyLoader && status !== null) {
      setShowTourneyLoader(true)
    }
  }, [status])

  const closeCommonModal = () => {
    store.HomeTourneysDetails.setRegMessage()
    commonModal.current && commonModal.current.hide()
  }

  const [regFeedback, setRegFeedback] = useState({
    buttons: [{ label: 'Okay', handler: closeCommonModal }],
    message: store.HomeTourneysDetails.regMessage,
    header: 'Info',
  })

  useEffect(() => {
    if (store.HomeTourneysDetails.regMessage) {
      commonModal.current && commonModal.current.show({ ...regFeedback, message: store.HomeTourneysDetails.regMessage })
      setRegFeedback({ ...regFeedback, message: store.HomeTourneysDetails.regMessage })
    }
  }, [store.HomeTourneysDetails.regMessage])

  const navigateToTableNavigator = (item?) => {
    navigation.navigate('SwitchTabs', {
      screen: 'PokerTableMain',
      params: {
        openTableIds: [item && {
          id: item.id,
          roomId: item.roomId,
          serverId: item.serverId,
          tourneyId: item.tourneyId,
          gameType: item.gameId,
          lobbyId: item.lobbyId,
          serverUrl: item.serverUrl,
          gameId: item.gameId,
          gameTitle: item.gameId ? translate(`gameVariants.variant-${item.gameId}`).toUpperCase() : ''
        }]
      }
    })
  }

  const onButtonPress = useCallback(async () => {
    switch (status) {
      case 1:
      case 2:
      case 4: {
        tourneyDetailsModalRef.current && tourneyDetailsModalRef.current.show()
        break
      }
      case 3: {
        const tableInfo = await joinMyTable(item.tourneyId, item.gameType, store.AuthDetails.userNickname)
        if (tableInfo) navigateToTableNavigator(tableInfo)
        break
      }
      case 5: {
        if (store.PokerTables.canJoinTables) {
          const tableInfo = await observeTable()
          if (tableInfo) navigateToTableNavigator(tableInfo)
        } else {
          Alert.alert(
            translate(`commonMessage.maximumTableOpened`),
            translate(`commonMessage.3TablesAllowed`),
            [
              { text: translate(`commonMessage.gotoMyTables`), onPress: () => { navigateToTableNavigator() } },
              { text: translate(`commonMessage.continue`), onPress: () => { } },
            ],
          )
        }

        break
      }
      case 9: {
        navigation.navigate('Cashier', { goBackRoute: 'HomeTourneyDetails' })
        break
      }
    }
  }, [status])

  const getData = async () => {
    unsubscribe.current = await getTourneyDetails(
      item.tourneyId,
      item.serverId,
      item.gameType,
      item.serverUrl,
    )
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      await getData()
    })
    return () => {
      task.cancel()
      if (unsubscribe.current) {
        unsubscribe.current()
      }
    }
  }, [item])

  useEffect(() => {
    return () => {
      clearData()
    }
  }, [])

  const renderIcon = source => <CustomImage source={source} style={styles.LargeIcon} />

  const renderFooter = () => {
    return (
      <CardView style={styles.Footer}>
        <View style={styles.FooterContentContainer}>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.SatellitesButton}
            disabled={!satelliteTourneyCount}
            onPress={() => { navigation.navigate('TourneySatelliteListing') }}
          >
            {satelliteTourneyCount > 0 && (
              <View style={styles.SatellitesContainer}>
                <CustomImage source={satellitesIcon} style={styles.SatellitesIconStyle} />
                <Text style={styles.SatellitesText}>{satelliteTourneyCount} satellites</Text>
              </View>
            )}
          </TouchableOpacity>
          {buttonDetails && (
            <View style={[styles.ButtonTriggerTableContainer, { backgroundColor: buttonDetails.backgroundColor }]}>
              <TouchableOpacity
                disabled={buttonDisabled}
                activeOpacity={buttonActiveOpacity}
                style={styles.ButtonTriggerTable}
                onPress={onButtonPress}
              >
                {shouldShowTicketAvailability && (
                  <View style={styles.TicketAvailableContainer}>
                    <Icon name={'my-tickets'} size={18} color={colors.palette.white} />
                    <Text style={styles.TicketAvailable}>Ticket{"\n"}Available</Text>
                  </View>
                )}
                <Text style={styles.ButtonTriggerTableText}>{buttonDetails.title}</Text>
                {!buttonDisabled && <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.white} />}
              </TouchableOpacity>
            </View>
          )}
        </View>
      </CardView>
    )
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      <Text style={styles.TourneyDetailText}>{description}</Text>
    </View>
  )

  const getRightComponent = () => (
    <Tooltip
      skipAndroidStatusBar={true}
      containerStyle={styles.DropDownContainer}
      backgroundColor={colors.palette.white}
      overlayColor={colors.palette.transparent}
      popover={renderPopover()}
      height={customProps.dropDownHeight}
      width={customProps.dropDownWidth}
    >
      <IconHeader
        icon="header-question"
        color={colors.palette.white}
        size={24}
        style={[styles.TableRoundButton, styles.IconQuestion]}
      />
    </Tooltip>
  )

  const tabs = useMemo(
    () => [
      {
        name: 'Details',
        icon: gameCardsIcon,
        Screen: Details,
      },
      {
        name: 'Entries',
        icon: userIcon,
        Screen: Entries,
      },
      {
        name: 'Prize',
        icon: gobletIcon,
        Screen: Prize,
      },
      {
        name: 'Tables',
        icon: tablesIcon,
        Screen: Tables,
      },
    ],
    [],
  )

  const getCenterComponent = () => (
    <View style={{ width: 270 }}>
      <Text
        numberOfLines={1}
        style={[styles.HeaderTitleText, item.name.length > 34 && styles.HeaderTitleTextSmall]}
      >
        {item.name}
      </Text>
    </View>
  )

  return (
    <>
      <HomeTourneyDetailsModal
        ref={tourneyDetailsModalRef}
        item={item}
        buyIn={buyIn}
        isUserRegistered={isUserRegistered}
        setTourneyRegistration={setTourneyRegistration}
        ticketAvailable={ticketAvailable}
        tournmentCoinType={tournmentCoinType}
      />
      <View style={styles.Container}>
        <ScreenHeader title={item.name} rightComponent={getRightComponent()} centerComponent={getCenterComponent()} />
        {success ? (
          !isLoading ? (
            <>
              <View style={styles.NavigatorContainer}>
                <Tab.Navigator
                  initialLayout={styles.InitialLayout}
                  screenOptions={{
                    lazy: false,
                    tabBarStyle: styles.TabBarStyle,
                    tabBarIndicatorStyle: styles.IndicatorStyle,
                    tabBarShowIcon: true,
                    tabBarActiveTintColor: colors.palette.blue04,
                    tabBarInactiveTintColor: colors.palette.grey71,
                    tabBarLabelStyle: styles.LabelStyle,
                    tabBarIconStyle: styles.NavigatorIconStyle,
                    tabBarPressColor: colors.palette.transparent
                  }}
                >
                  {tabs.map(({ icon, name, Screen }) => (
                    <Tab.Screen key={name} name={name} options={{ tabBarIcon: () => renderIcon(icon) }}>
                      {props => <Screen {...props} tourneyInfo={item} />}
                    </Tab.Screen>
                  ))}
                </Tab.Navigator>
              </View>
              {renderFooter()}
            </>
          ) : (
            <LoadProgress />
          ))
          : <GenericErrorLottie
            title={translate(`tableErrorMessages.miniTourneyFailed`)}
            lottieSource={images['image_no_results']}
            actionText={'Retry'}
            onPress={getData}
            isLottie={false}
            isImage={true}
          />}
        <PokerModalCommon ref={commonModal} />
      </View>
    </>
  )
})
