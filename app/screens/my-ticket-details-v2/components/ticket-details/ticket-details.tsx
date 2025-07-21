import React, { JSX, useCallback, useMemo, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { getImage } from '@assets'
import { RemainingTime } from '..'
import { styles } from './ticket-details.styles'
import { InfoSection, InfoSectionType, HorizontalLine } from './components'
import { GAME_LIST_TYPE, LOBBY_TYPE, MY_TICKETS_SOURCE_LABEL, TOURNEY_LISTING_STATUS, TourneyDetailsTabName, MyTicketsActiveTicketGroup, TicketDetailsParams, MY_TICKETS_TICKET_TYPE, TICKET_TYPE } from '@constants'
import Animated, { useSharedValue, useAnimatedStyle, withTiming, LinearTransition, FadeIn, FadeOut } from 'react-native-reanimated'
import {
  CustomFastText,
  CustomImage,
  CustomPressable,
  CustomView,
  Icon,
  LoadProgressV2,
  ReanimatedFlatList,
  TourneyListItem
} from '@components'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat, Logger } from '@services'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface EligibleTournament extends TourneyType {
  userTicketStatus?: string
  status: TOURNEY_LISTING_STATUS
  isTicketAvailable: boolean
}

interface TicketDetailsProps {
  route: {
    params: {
      ticketGroupId: number | string
      openRefundModal?: (data: TicketDetailsParams) => void
    }
  }
}

interface RemainingTicketsTagProps {
  total: number
  remaining: number
  styles: { [key: string]: StyleProp<ViewStyle> }
}

interface HeaderProps {
  source: string
  totalTicketCount: number
}

const RemainingTicketsTag = ({ total, remaining, styles }: RemainingTicketsTagProps): JSX.Element => (
  <CustomView style={styles.RemainingTickets}>
    <CustomFastText style={styles.TicketsText}>{`${remaining}/${total} Tickets Remaining`}</CustomFastText>
  </CustomView>
)

export const TabTicketsDetails: React.FunctionComponent<TicketDetailsProps> = observer(({ route }) => {
  const { ticketGroupId, openRefundModal } = route?.params || {}
  const { UserTicketsV2Store, AuthStore } = useStores()
  const { activeTickets, activeTicketDetailId, setActiveTicketDetailId, getActiveTickets } = UserTicketsV2Store
  const [loading, setLoading] = useState<boolean>(false)
  const [isActiveBtn, setIsActiveBtn] = useState<boolean>(false)
  const { colors } = useTheme()

  useFocusEffect(
    useCallback(() => {

      const fetchData = async (): Promise<void> => {
        try {
          setLoading(true)
          if (!activeTicketDetailId) {
            await getActiveTickets()
          }
          setLoading(false)

          const matchedItem = activeTickets.find((t) => t.ticketGroupId === ticketGroupId)
          const ticketTourneyList = await UserTicketsV2Store.getOtherTourneyList(matchedItem?.ticketAmount ?? 0)
          const isValid = Object.values(ticketTourneyList).flat().length
          setIsActiveBtn(!isValid)
        } catch (error) {
          Logger.error(`Ticket Details::Error fetching data on focus: ${JSON.stringify({ error })}`, error)
        }
      }

      fetchData()

    }, [activeTicketDetailId])
  )

  const item: MyTicketsActiveTicketGroup | undefined = useMemo(
    () => activeTickets.find((t) => t.ticketGroupId === ticketGroupId),
    [activeTickets, ticketGroupId]
  )

  if (!item) {
    return (
      <CustomView style={styles.LoaderSection}>
        <LoadProgressV2 showLoaderText={false} />
      </CustomView>
    )
  }

  const {
    totalTicketCount,
    usedTicketCount,
    eligibleTournaments,
    source,
    refundedTicketCount,
    expiredTicketCount,
    isRefundable,
    isOtherTournamentPlayable,
    title,
    isGroupTicket
  } = item || {}

  const remainingTicketCount = (totalTicketCount ?? 0) - ((usedTicketCount ?? 0) + (refundedTicketCount ?? 0) + (expiredTicketCount ?? 0))
  const expiryTimeInDay = Number(getCountDownInDHMSFormat(item.ticketExpiryTimestamp - Date.now(), COUNTDOWN_FORMAT.D))
  const expiryTime =
    expiryTimeInDay > 0
      ? `${expiryTimeInDay} Day${expiryTimeInDay > 1 ? 's' : ''}`
      : getCountDownInDHMSFormat((item?.ticketExpiryTimestamp ?? 0) - Date.now(), COUNTDOWN_FORMAT.HM_SMALL)

  const navigation = useNavigation()

  const navigateToOtherTourney = (): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_DETAILS_OTHER_TOURNAMENT_CLICKED, AuthStore)
    navigation.navigate('MyTicketTourneyList', {
      ticketAmount: item.ticketAmount
    })
    setActiveTicketDetailId(false)
  }
  const onTourneyPress = useCallback(
    (tourney: TourneyType, initialTabName: TourneyDetailsTabName = TourneyDetailsTabName.DetailsTab) => {
      trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_DETAILS_TOURNAMENT_CARD_CLICKED, AuthStore, {
        is_group_tournament: isGroupTicket,
        ticket_name: title,
        tournament_name: tourney.tourneyName,
        tournament_id: tourney.tourneyId,
        buy_in: tourney.buyIn,
        refundable: isRefundable
      })
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          tourneyShortName: tourney.tourneyShortName,
          listType: GAME_LIST_TYPE.TOURNAMENT,
          lobbyId: LOBBY_TYPE.TOURNEY,
          buyIn: tourney.buyIn,
          tourneyCoinType: 1,
          lobbyName: tourney.lobbyName,
          isNGE: tourney.isNGE,
          status: tourney.status,
          trophyIcon: tourney.detailsImg,
          listingImg: tourney.listingImg,
          isMultiDay: tourney.isMultiDay,
          isFinalDay: tourney.isFinalDay,
          parentTournamentId: tourney.parentTournamentId,
          timerTournament: tourney.timerTournament,
          bountyTournament: tourney.bountyTournament,
          isSubscriptionEnabled: tourney.isSubscriptionEnabled,
          subscribedMemberBuyin: tourney.subscribedMemberBuyin
        },
        initialTabName
      })
      setActiveTicketDetailId(false)
    },
    [navigation, setActiveTicketDetailId]
  )

  const openModal = (data: TicketDetailsParams): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_DETAILS_REFUND_CLICKED, AuthStore)
    openRefundModal?.(data)
  }

  const getInfoType: (item: MyTicketsActiveTicketGroup, remainingTicketCount: number) => InfoSectionType | null = (item, remainingTicketCount) => {
    if (item.tournamentStatus === TOURNEY_LISTING_STATUS.FINISHED || item.tournamentStatus === TOURNEY_LISTING_STATUS.CANCELLED) {
      return InfoSectionType.FINISHED
    } else if (remainingTicketCount === 0) {
      return InfoSectionType.USED
    } else if (item.isRefundable) {
      return InfoSectionType.REFUNDABLE
    } else {
      return null
    }
  }

  const HeaderComponent = ({ source, totalTicketCount }: HeaderProps): JSX.Element => {
    const animationProgress = useSharedValue(1)
    const infoType = getInfoType(item, remainingTicketCount)

    const animatedStyle = useAnimatedStyle(() => ({
      opacity: animationProgress.value,
      height: animationProgress.value === 0 ? 0 : undefined,
      overflow: 'hidden'
    }))

    const handleDismiss = (): void => {
      UserTicketsV2Store.updateRefundableInfoCount()
      animationProgress.value = withTiming(0, { duration: 300 })
    }
    return (
      <Animated.View entering={FadeIn.springify()} exiting={FadeOut.springify()} style={styles.ListHeaderWrapper}>
        {infoType !== null
          ? (
            <Animated.View style={animatedStyle} layout={LinearTransition.springify()}>
              <InfoSection type={infoType} isRefundable={isRefundable} showDismiss onDismiss={handleDismiss} />
            </Animated.View>
          )
          : null}

        <CustomView style={styles.SourceContainer}>
          {item?.ticketType === TICKET_TYPE.TICKET_TYPE_PSL
            ? (
              <CustomFastText style={styles.SourceText}>{'Source: PSL'}</CustomFastText>
            )
            : (
              <CustomFastText style={styles.SourceText}>{`Source: ${MY_TICKETS_SOURCE_LABEL[source]}`}</CustomFastText>
            )}
        </CustomView>
        <CustomView style={styles.PlayTourneyWrapper}>
          <CustomView>
            <RemainingTicketsTag total={totalTicketCount ?? 0} remaining={remainingTicketCount} styles={styles} />
            <CustomFastText style={styles.PlayText}>{translate('myTickets.playTournaments')}</CustomFastText>
          </CustomView>
          {item?.isRefundable
            ? (
              <CustomPressable style={styles.RefundBtn} disabled={remainingTicketCount <= 0} onPress={() => openModal(item)}>
                <CustomFastText style={[styles.RefundText, remainingTicketCount <= 0 && styles.DisabledRefundBtn]}>Refund</CustomFastText>
                <Icon
                  name={'header-back'}
                  size={12}
                  color={remainingTicketCount <= 0 ? colors.palette.greyB8B : colors.headerColor}
                  style={styles.ChevronIcon}
                />
              </CustomPressable>
            )
            : null}
        </CustomView>
      </Animated.View>
    )
  }

  const FooterComponent = (): JSX.Element | null => {
    const infoType = getInfoType(item, remainingTicketCount)
    if (!item.isRefundable) return null
    const isValid = !isOtherTournamentPlayable || isActiveBtn || infoType === InfoSectionType.USED
    return (
      <CustomView style={styles.ListFooterWrapper}>
        <CustomView style={styles.SeparatorSection}>
          <HorizontalLine width={'45%'} />
          <CustomFastText style={styles.SeparatorText}>OR</CustomFastText>
          <HorizontalLine width={'45%'} />
        </CustomView>
        <CustomPressable
          style={[styles.OtherTournamentsCTA, isValid && styles.DisabledCTA]}
          disabled={isValid}
          onPress={navigateToOtherTourney}
        >
          <CustomView style={styles.CTALeftSection}>
            <CustomImage source={ isValid ? getImage('image_disabled_ticket') : getImage('image_ticket_details_ticket_icon')} resizeMode="contain" style={styles.TicketIcon} />
            <CustomFastText style={[styles.CTAText, isValid && styles.DisabledText]}>{translate('myTickets.userForOtherTournaments')}</CustomFastText>
          </CustomView>
          <Icon name={'header-back'} size={16} color={isValid ? colors.palette.grey9D : colors.headerColor} style={styles.ChevronIcon} />
        </CustomPressable>
      </CustomView>
    )
  }

  const renderItem = useCallback(({ item, index }: { item: EligibleTournament; index: number }) => {
    const isFinished = !item?.isTicketAvailable
    const updatedItem = {
      ...item,
      lateRegEndTime: item?.lateRegistrationEndTimeStamp
    }

    return (
      <CustomView key={index} style={isFinished && styles.DisabledTourneyCard} pointerEvents={isFinished ? 'none' : undefined}>
        <TourneyListItem
          tourney={updatedItem}
          isNewListing={true}
          onPress={onTourneyPress}
          style={isFinished ? styles.DisabledTourneyBtn : undefined}
          dimmed={isFinished}
        />
      </CustomView>
    )
  }, [])

  return (
    <CustomView style={styles.Container}>
      <RemainingTime timeLeft={expiryTime} />
      {loading
        ? (
          <CustomView style={styles.LoaderSection}>
            <LoadProgressV2 showLoaderText={false} />
          </CustomView>
        )
        : (
          <Animated.View
            entering={FadeIn.springify()}
            exiting={FadeOut.springify()}
            layout={LinearTransition.springify()}
            style={styles.DetailContainer}
          >
            <ReanimatedFlatList
              data={eligibleTournaments}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={() => <HeaderComponent source={source} totalTicketCount={totalTicketCount} />}
              renderItem={renderItem}
              ListFooterComponent={FooterComponent}
            />
          </Animated.View>
        )}
    </CustomView>
  )
})

TabTicketsDetails.displayName = 'TabTicketsDetails'
