import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, InteractionManager, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableButton, CustomTouchableOpacity, GenericErrorLottie, IconHeader, LoadProgress, ScreenHeader, Tooltip } from '@components'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { images, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { translate } from '@translate'
import { GameVariants, TOURNEY_DETAILS_STATUS, TourneyDetailsPresets, TourneyType, LOBBY_TYPE } from '@constants'

import { HomeTourneyDetailsTopNavigator } from '../../navigation/home-tourney-details-navigator'
import { PokerModalCommon } from '../poker-tables/poker-modals/poker-modal-common/poker-modal-common'
import { HomeTourneyDetailsModal } from './components/modal-screen/modal-screen'

import { makeStyles } from './home-tourney-details.styles'

const customProps = {
  dropDownHeight: 112,
  dropDownWidth: 226,
}

export interface CashGamesModalProps {
  route: {
    params: {
      tourney: TourneyType
    }
  }
}

export const HomeTourneyDetails: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { tourney } = props.route.params
  const navigation = useNavigation()
  const store = useStores()

  const commonModal = useRef(null)
  const tourneyDetailsModalRef = useRef(null)

  const unsubscribeTourney = useRef(null)
  const unsubscribeBalance = useRef(null)
  const taskRef = useRef(null)

  const {
    tourneyStatus,
    buyIn,
    isLoading,
    isUserRegistered,
    description,
    satelliteTourneyCount,
    ticketAvailable,
    tourneyCoinType,
    success,
    isBonusChipsAllowed
  } = store.HomeTourneysDetails

  const shouldShowTicketAvailability = ticketAvailable && [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.LATE_REG].includes(tourneyStatus)

  const buttonDisabled = [
    TOURNEY_DETAILS_STATUS.ANNOUNCED,
    TOURNEY_DETAILS_STATUS.FINISHED,
    TOURNEY_DETAILS_STATUS.ALLOTING_SEAT,
    TOURNEY_DETAILS_STATUS.SEATING,
    TOURNEY_DETAILS_STATUS.CANCELLED,
    TOURNEY_DETAILS_STATUS.REGISTERED,
    TOURNEY_DETAILS_STATUS.TICKET_UNAVAILABLE
  ].includes(tourneyStatus)
  const canUserRegister = [
    TOURNEY_DETAILS_STATUS.REGISTER,
    TOURNEY_DETAILS_STATUS.LATE_REG,
    TOURNEY_DETAILS_STATUS.BUY_CHIPS
  ].includes(tourneyStatus)

  const buttonDetails = TourneyDetailsPresets[tourneyStatus]

  useFocusEffect(useCallback(() => {
    const userBalanceHandler = async() => {
      if (!unsubscribeBalance.current) {
        unsubscribeBalance.current = await store.AuthStore.getUserBalance()
      }
    }
    userBalanceHandler().then()
    return () => {
      unsubscribeBalance.current && unsubscribeBalance.current()
    }
  }, []))

  const closeCommonModal = () => {
    store.HomeTourneysDetails.setRegMessage()
    commonModal.current?.hide()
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

  const navigateToTableNavigator = (table?) => {
    navigation.navigate('PokerTableMain', {
      openTableIds: [table && {
        id: table.id,
        roomId: table.roomId,
        serverId: table.serverId,
        tourneyId: table.tourneyId,
        gameType: table.gameId,
        lobbyId: table.lobbyId,
        serverUrl: table.serverUrl,
        gameId: table.gameId,
        gameTitle: table.gameId ? GameVariants[table.gameId].toUpperCase() : ''
      }],
      disableAnimation: true
    })
  }

  const onButtonPress = useCallback(async () => {
    switch (tourneyStatus) {
      case TOURNEY_DETAILS_STATUS.REGISTER:
      case TOURNEY_DETAILS_STATUS.UNREGISTER:
      case TOURNEY_DETAILS_STATUS.LATE_REG: {
        trackCustomEventFirebase(TRACK_EVENTS.TOUR_REGISTER_CLICK, store.AuthStore, {
          screenName: store.NavigationState.currentRouteName || "",
          gameType: GameVariants[tourney.gameId],
          listType: LOBBY_TYPE[tourney.lobbyId],
          isLateReg: tourneyStatus === TOURNEY_DETAILS_STATUS.LATE_REG
        })
        tourneyDetailsModalRef.current && tourneyDetailsModalRef.current.show()
        break
      }
      case TOURNEY_DETAILS_STATUS.JOIN_MY_TABLE: {
        const tableInfo = await store.HomeTourneysDetails.joinMyTable(tourney.tourneyId, tourney.gameType, store.AuthStore.userNickname)
        if (tableInfo) navigateToTableNavigator(tableInfo)
        break
      }
      case TOURNEY_DETAILS_STATUS.OBSERVE_TABLE: {
        if (store.PokerTables.canJoinTables) {
          const tableInfo = await store.HomeTourneysDetails.observeTable()
          if (tableInfo) navigateToTableNavigator(tableInfo)
        } else {
          Alert.alert(
            translate(`commonMessages.maximumTableOpened`),
            translate(`commonMessages.3TablesAllowed`),
            [
              { text: translate(`commonMessages.gotoMyTables`), onPress: () => { navigateToTableNavigator() } },
              { text: translate(`commonMessages.continue`), onPress: () => { } },
            ],
          )
        }

        break
      }
      case TOURNEY_DETAILS_STATUS.BUY_CHIPS: {
        const params = { goBackRoute: 'HomeTourneyDetails' }
        navigation.navigate('CashierAddCash', params)
        break
      }
    }
  }, [tourneyStatus])

  const getTourneyDetails = async () => {
    unsubscribeTourney.current = await store.HomeTourneysDetails.getTourneyDetails(tourney)
  }

  useEffect(() => {
    if (tourney && store.isLobbyConnected) {
      taskRef.current = InteractionManager.runAfterInteractions(getTourneyDetails)
    }
  }, [tourney, store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeTourneysDetails.clearData()
      unsubscribeTourney.current && unsubscribeTourney.current()
      taskRef.current && taskRef.current.cancel()
    }
  }, [])

  const renderFooter = () => {
    return (
      <CardView style={styles.Footer}>
        <View style={styles.FooterContentContainer}>
          <View style={styles.RowView}>
            <CustomTouchableOpacity
              style={styles.SatellitesButton}
              disabled={!satelliteTourneyCount}
              onPress={() => navigation.navigate('TourneySatelliteListing')}
            >
              {satelliteTourneyCount > 0 && (
                <View style={styles.SatellitesContainer}>
                  <CustomImage source={images['image_satellites']} style={styles.SatellitesIconStyle} />
                  <CustomText style={styles.SatellitesText}>{satelliteTourneyCount} satellites</CustomText>
                </View>
              )}
            </CustomTouchableOpacity>
            {buttonDetails && (
              <View>
                <CustomTouchableButton
                  viewStyle={[styles.ButtonTriggerTableContainer, { backgroundColor: buttonDetails.backgroundColor }]}
                  onPress={onButtonPress}
                  disabled={buttonDisabled}
                >
                  {shouldShowTicketAvailability && (
                    <View style={styles.TicketAvailableContainer}>
                      <Icon name={'my-tickets'} size={18} color={colors.palette.white} />
                      <CustomText style={styles.TicketAvailable}>Ticket{'\n'}Available</CustomText>
                    </View>
                  )}
                  <CustomText style={styles.ButtonTriggerTableText}>{buttonDetails.label}</CustomText>
                  {!buttonDisabled && <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.white} />}
                </CustomTouchableButton>
                {canUserRegister && !isBonusChipsAllowed && (
                  <CustomText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomText>
                )}
              </View>
            )}
          </View>
        </View>
      </CardView>
    )
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      <CustomText style={styles.TourneyDetailText}>{description}</CustomText>
    </View>
  )

  const getRightComponent = () => (
    <Tooltip
      skipAndroidStatusBar={true}
      containerStyle={styles.DropDownContainer}
      backgroundColor={colors.screenBackgroundColorHigh}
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

  const getCenterComponent = () => (
    <View style={styles.CenterComponent}>
      <CustomText
        numberOfLines={1}
        style={[styles.HeaderTitleText, tourney.tourneyName?.length > 34 && styles.HeaderTitleTextSmall]}
      >
        {tourney.tourneyName}
      </CustomText>
    </View>
  )

  return (
    <>
      <HomeTourneyDetailsModal
        ref={tourneyDetailsModalRef}
        tourney={tourney}
        buyIn={buyIn}
        isUserRegistered={isUserRegistered}
        ticketAvailable={ticketAvailable}
        tourneyCoinType={tourneyCoinType}
        showPromoBalanceText={canUserRegister && !isBonusChipsAllowed}
      />
      <View style={styles.Container}>
        <ScreenHeader title={tourney.tourneyName} rightComponent={getRightComponent()} centerComponent={getCenterComponent()} />
        {
          success
            ? !isLoading
                ? (
                <>
                  <View style={styles.NavigatorContainer}>
                    <HomeTourneyDetailsTopNavigator {...props}/>
                  </View>
                  {renderFooter()}
                </>
                  )
                : <LoadProgress />
            : (
              <GenericErrorLottie
                title={translate(`pokerTable.miniTourneyFailed`)}
                lottieSource={images['image_no_results']}
                actionText={'Retry'}
                onPress={getTourneyDetails}
                isLottie={false}
                isImage={true}
              />
              )
        }
        <PokerModalCommon ref={commonModal} />
      </View>
    </>
  )
})
