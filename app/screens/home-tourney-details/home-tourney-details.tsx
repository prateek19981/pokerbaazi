import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'
import { Tooltip } from 'react-native-elements'
import { observer } from 'mobx-react-lite'

import { Details, Entries, Prize, Tables } from './components'
import { useStores } from '@models'

import { styles } from './home-tourney-details.styles'
import Presets from './home-tourney-details.presets'

import { colors, Icon } from '@theme'
import { CardView, IconHeader, ScreenHeader } from '../../components'
import { LoadProgress } from '../../components/load-progress/load-progress'

import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { CustomImage } from '../../components/custom-image/custom-image'
import { DATE_FORMAT, getDateDiffInMiliseconds, getMillis, images } from '@utils'
import { HomeTourneyDetailsModal } from './components/modal-screen/modal-screen'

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

const getServerId = serverId => {
  const [first] = serverId.split('.')

  return +first[first.length - 1]
}

export const HomeTourneyDetails: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { item } = props.route.params

  const navigation = useNavigation()
  const store = useStores()
  const unsubscribe = useRef(null)
  const commonModal = useRef(null)
  const tourneyDetailsModalRef = useRef(null)

  const MainTourneyDetails = store.HomeTourneysDetails
  const status = MainTourneyDetails.tourneyStatus
  const { buyIn, isUserRegistered, setTourneyRegistration, tourneyStartTime } = MainTourneyDetails
  const timeDifference = getDateDiffInMiliseconds(Date.now(), getMillis(tourneyStartTime, DATE_FORMAT['MMM_DD_YYYY_HHmm']))
  const buttonDisabled = status === 5
  const isRegisteredAndStarted = !(status === 2 && timeDifference < 0)

  const buttonDetails = Presets[status]

  const closeCommonModal = () => {
    store.HomeTourneysDetails.setRegMessage()
    commonModal.current.hide()
  }

  const [regFeedback, setRegFeedback] = useState({
    buttons: [{ label: 'Okay', handler: closeCommonModal }],
    message: store.HomeTourneysDetails.regMessage,
    header: 'Info',
  })

  useEffect(() => {
    if (store.HomeTourneysDetails.regMessage) {
      commonModal.current.show({ ...regFeedback, message: store.HomeTourneysDetails.regMessage })
      setRegFeedback({ ...regFeedback, message: store.HomeTourneysDetails.regMessage })
    }
  }, [store.HomeTourneysDetails.regMessage])

  const onButtonPress = useCallback(async () => {
    switch (status) {
      case 1:
      case 2:
      case 8: {
        tourneyDetailsModalRef.current.show()
        break
      }
      case 4:
      case 11: {
        const tableInfo = await MainTourneyDetails.joinMyTable(item.tourneyId, item.gameType, store.AuthDetails.userNickname)
        if (tableInfo) navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
        break
      }
      case 6: {
        navigation.navigate('HomeNavigator', {
          screen: 'CashierAddCash',
          params: { goBackRoute: 'HomeTourneyDetails' },
        })
        break
      }
      case 9: {
        const tableInfo = await MainTourneyDetails.observeTable()
        if (tableInfo) navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
        break
      }
    }
  }, [status])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      unsubscribe.current = await MainTourneyDetails.getTourneyDetails(
        item.tourneyId,
        item.serverId,
        item.gameType,
        item.serverUrl,
      )
    })

    return () => {
      task.cancel()
      if (unsubscribe.current) {
        unsubscribe.current()
      }
    }
  }, [item])

  const renderIcon = source => <CustomImage source={source} style={styles.LargeIcon} />

  const renderFooter = () => {
    return (
      <CardView style={styles.Footer}>
        <View style={styles.FooterContentContainer}>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.SatellitesButton}
            disabled={!MainTourneyDetails.satelliteTourneyCount}
            onPress={() => navigation.navigate('TourneySatelliteListing')}
          >
            {MainTourneyDetails.satelliteTourneyCount > 0 && (
              <View style={styles.SatellitesContainer}>
                <CustomImage source={satellitesIcon} style={styles.SatellitesIconStyle} />
                <Text style={styles.SatellitesText}>{MainTourneyDetails.satelliteTourneyCount} satellites</Text>
              </View>
            )}
          </TouchableOpacity>
          {(buttonDetails && isRegisteredAndStarted) && (
            <View style={[styles.ButtonTriggerTableContainer, { backgroundColor: buttonDetails.backgroundColor }]}>
              <TouchableOpacity
                disabled={buttonDisabled}
                activeOpacity={buttonActiveOpacity}
                style={styles.ButtonTriggerTable}
                onPress={onButtonPress}
              >
                <Text style={styles.ButtonTriggerTableText}>{buttonDetails.title}</Text>
                {status !== 5 && <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.white} />}
              </TouchableOpacity>
            </View>
          )}
        </View>
      </CardView>
    )
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      <Text style={styles.TourneyDetailText}>{MainTourneyDetails.description}</Text>
    </View>
  )

  const getRightComponent = () => (
    <Tooltip
      skipAndroidStatusBar={false}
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

  return (
    <>
      <HomeTourneyDetailsModal
        ref={tourneyDetailsModalRef}
        item={item}
        buyIn={buyIn}
        isUserRegistered={isUserRegistered}
        setTourneyRegistration={setTourneyRegistration}
      />
      <View style={styles.Container}>
        <ScreenHeader title={item.name} rightComponent={getRightComponent()} />
        {!MainTourneyDetails.isLoading ? (
          <>
            <View style={styles.NavigatorContainer}>
              <Tab.Navigator
                initialLayout={styles.InitialLayout}
                lazy={false}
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
        )}
        <PokerModalCommon ref={commonModal} />
      </View>
    </>
  )
})
