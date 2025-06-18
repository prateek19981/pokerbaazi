
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { AnimationType, CustomImage, CustomShimmerPlaceholder, CustomText, CustomTouchable, CustomView, ReanimatedCarousel, ShimmerType } from '@components'
import { config } from '@config'
import { appendTextForSingular, convertNumberToCommasKLC, deeplinkNavigate, Device, getDate, getDateDiffInMilliseconds, getTime, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { styles } from './nps-featured-tournament.styles'
import { getImage } from '@assets'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE, LOBBY_TYPE, TOURNEY_LISTING_STATUS } from '@constants'
import { LobbyType, useFeaturedTourneyListGraphQL } from './../../../home-tourney/use-tourney-list'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors, palette } from '@theme'

interface NpsFeaturedTournamentProps {
  sectionTitle?: string
  sectionDesc?: string
  featuredData?: object
  tab?: number
}

export const NpsFeaturedTournament: React.FunctionComponent<NpsFeaturedTournamentProps> = (props) => {

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])
  const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])
  const navigation = useNavigation()
  const store = useStores()

  const { sectionTitle = '', sectionDesc = '', featuredData = {}, tab } = props
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [featuredList, setFeaturedList] = useState<TourneyType[]>(null)
  const onError = () => {}
  const { data, fetchTourneys } =  useFeaturedTourneyListGraphQL(LobbyType.TOURNAMENT, onError)

  const isPagination =  featuredList?.length > 1
  const onProgressChange = (_, activeItemIndex: number): void => {
    if (Array.isArray(featuredList) && featuredList?.length > 0) {
      activeItemIndex = Math.round(activeItemIndex) % featuredList.length
    }
    setActiveIndex(activeItemIndex)
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={styles.PaginationContainer}>
      {featuredList?.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )

  const onMorePress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, store.AuthStore, {
      banner_name: sectionTitle,
      cta: 'More Tournaments'
    })
    navigation.navigate('HomeTourney', { screen: `TAB${tab}`, shouldGoBack: true })
  }

  useEffect(() => {
    const categories = [
      'ANNOUNCED',
      'FINISHED',
      'LATE_REG',
      'STARTED',
      'STARTING_LATER',
      'STARTING_NEXT'
    ]
    const response = data?.listTournamentsV2?.tournamentList
    if (response && categories.some((category) => response?.[category])) {
      const featuredList = categories
        .flatMap((category) => response[category] || [])
        .filter((item: any) => item.featured === true)

      const currentTime = Date.now()
      const tomorrowEnd = new Date()
      tomorrowEnd.setDate(tomorrowEnd.getDate() + 1)
      tomorrowEnd.setHours(23, 59, 59, 999)
      const tomorrowEndTime = tomorrowEnd.getTime()
      let filteredTournaments = featuredList?.filter(
        (tourney) =>
          tourney.status === TOURNEY_LISTING_STATUS.LATE_REG ||
          ((tourney.startTime > currentTime && tourney.startTime <= tomorrowEndTime) &&
            (tourney.status === TOURNEY_LISTING_STATUS.REGISTERING ||
              tourney.status === TOURNEY_LISTING_STATUS.REGISTERED))
      )
      const registeredTournaments = response.REGISTERED || []
      filteredTournaments = filteredTournaments.map((tourney) => {
        const registeredMatch = registeredTournaments.find(
          (regTourney: any) => regTourney.tourneyId === tourney.tourneyId
        )
        return registeredMatch || tourney
      })
      filteredTournaments.sort((a, b) => a.startTime - b.startTime)

      //filtering based on display tab in tournament listing (set from config)
      const finalList = tab ? filteredTournaments.filter((tourney) => tourney.tabs?.includes(tab)) : filteredTournaments

      setFeaturedList(finalList)
    }
  }, [data])

  useFocusEffect(
    useCallback(() => {
      fetchTourneys()
    }, [])
  )
  const onCardPress = useCallback((item) => {

    trackEventCleverTap(TRACK_EVENTS.TCOC_TOURNAMENT_CLICKED, store?.AuthStore, {
      tournament_name: item.tourneyName,
      tournament_id: item.tourneyId,
      status: item.status,
      buyin: item.buyIn
    })

    //FE Function, tournament_name, tournament_id, state, buyin

    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        tourneyId: item.tourneyId,
        serverId: item.serverId,
        gameType: item.gameType,
        serverUrl: item.serverUrl,
        tourneyName: item.tourneyName,
        tourneyShortName: item.tourneyShortName,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        lobbyId: LOBBY_TYPE.TOURNEY,
        buyIn: item.buyIn,
        tourneyCoinType: 1,
        lobbyName: item.lobbyName,
        isNGE: item.isNGE,
        status: item.status
      }
    })
  }, [])
  const renderItem = ({ item }): React.ReactElement => {
    let date = getDate(item?.startTime)
    if (date === getDate(Date.now())) {
      date = 'Today'
    }
    let time = getTime(item?.startTime)
    const timeDiffInMinutes = Math.ceil(getDateDiffInMilliseconds(Date.now(), item?.startTime) / 60000)
    if (timeDiffInMinutes >= 0 && timeDiffInMinutes <= 30) {
      date = 'Starts in'
      time = appendTextForSingular(timeDiffInMinutes || 1, 'min', 's')
    }
    const formattedStatus = (item?.status == TOURNEY_LISTING_STATUS.LATE_REG) ? 'Late Reg' : (item?.status?.charAt(0).toUpperCase() + item?.status?.slice(1).toLowerCase())

    return (
      <CustomTouchable
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        style={styles.FeaturedCard}
        onPress={() => onCardPress(item)}
        activeOpacity={activeOpacity}
      >
        <CustomView style={styles.FeaturedCardLeftContainer}>
          <CustomImage
            source={item?.listingImg ? { uri: item?.listingImg } : getImage('image_nps_featured_medal')}
            style={styles.FeaturedMedal}
            contentFit={'contain'}
          />
          <CustomView style={styles.CardTopRightContainer}>
            <CustomText numberOfLines={1} style={styles.TournamentNameText}>
              {item?.tourneyShortName}
            </CustomText>
            <CustomView style={styles.TournamentInfoContainer}>
              <CustomView style={styles.TournamentPrizeContainer}>
                <CustomImage style={styles.TournamentPrizeIcon} source={images.image_games_tournament_prize} />
                <CustomText style={[styles.TournamentInfoText, styles.TournamentPrizeText]}>
                  {`₹${convertNumberToCommasKLC(item?.winAmount, true, false, true)}`}
                </CustomText>
              </CustomView>
              <CustomView style={styles.TournamentPlayersContainer}>
                <CustomImage style={styles.TournamentPlayersIcon} source={images.image_games_tournament_players} />
                <CustomText style={[styles.TournamentInfoText, styles.TournamentPlayersText]}>{item?.playerCount}</CustomText>
              </CustomView>
              <CustomView  style={styles.TournamentEntryContainer}>
                <CustomImage
                  style={styles.TournamentEntryIcon}
                  source={item?.isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry}
                />
                <CustomText
                  style={[styles.TournamentInfoText,  styles.TournamentEntryText]}
                >
                  {item?.isEntryTicket ? `(${translate('tourney.ticket')})` : `₹${convertNumberToCommasKLC(item?.buyIn, true, false, true)}`}
                </CustomText>
              </CustomView>
            </CustomView>
            <CustomView
              style={styles.TournamentTimeStatusView}
            >
              <CustomText  style={styles.TournamentDateText} numberOfLines={1}>
                {date}
                <CustomText style={styles.TournamentTimeText}>
                  {'  '}{time}
                </CustomText>
              </CustomText>
              <CustomView
                style={[styles.TournamentStatusView, { backgroundColor: item?.status === TOURNEY_LISTING_STATUS.LATE_REG ? colors.palette.green0F : colors.palette.blue04 }]}
              >
                <CustomText style={styles.TournamentStatusText}>
                  {formattedStatus}
                </CustomText>
                <CustomView style={styles.TournamentStatusArrow} />
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={item?.firstRankPrize > 0 ? styles.FirstPrizeContainer : styles.FirstPrizeContainerWithZeroValue}>
          {item?.firstRankPrize > 0
            ? <>
              <CustomImage style={styles.FirstPrizeIcon} source={getImage('first_rank_icon_yellow_fill')} />
              <CustomText style={styles.FirstPrizeText}>{`₹${convertNumberToCommasKLC(item?.firstRankPrize, false, true, true)}`}</CustomText>
            </>
            : null
          }
        </CustomView>
      </CustomTouchable>
    )
  }

  return (
    featuredList == null
      ? (
        <CustomView style={styles.ShimmerWrapper}>
          <CustomShimmerPlaceholder
            shimmerColors={[palette.black2A2A, palette.black1718, palette.black2A2A]}
            count={1}
            style={styles.ShimmerHeader}
            shimmerType={ShimmerType.SHIMMER}
          />
          <CustomShimmerPlaceholder
            shimmerColors={[palette.black2A2A, palette.black1718, palette.black2A2A]}
            count={1}
            style={styles.ShimmerSubHeader}
            shimmerType={ShimmerType.SHIMMER}
          />
          <CustomShimmerPlaceholder
            shimmerColors={[palette.black2A2A, palette.black1718, palette.black2A2A]}
            count={1}
            style={styles.ShimmerContent}
            shimmerType={ShimmerType.SHIMMER}
          />
          <CustomShimmerPlaceholder
            shimmerColors={[palette.black2A2A, palette.black1718, palette.black2A2A]}
            count={1}
            style={styles.ShimmerButton}
            shimmerType={ShimmerType.SHIMMER}
          />
        </CustomView>
      )
      : featuredList?.length > 0
        ? (
          <>
            <CustomView style={styles.FeaturedContainer} testID={'featured-dynamic-banner'}>
              {sectionTitle
                ? (
                  <CustomView style={styles.Header}>
                    <CustomText style={styles.Title}>{sectionTitle}</CustomText>
                    {sectionDesc ? <CustomText style={styles.SubTitle}>{sectionDesc}</CustomText> : null}
                  </CustomView>
                )
                : null}

              <ReanimatedCarousel
                enabled={true}
                loop={false}
                width={Device.screenWidth}
                height={isPagination ? 186 : 166}
                autoPlay={false}
                data={featuredList}
                renderItem={renderItem}
                panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
                onProgressChange={onProgressChange}
                style={styles.FeaturedContainerList}
              />

              {isPagination && <Pagination />}

              <CustomTouchable
                useRn={Device.isIOS}
                animated={Device.isIOS}
                animationType={animationType}
                style={styles.MoreContainer}
                onPress={onMorePress}
                activeOpacity={activeOpacity}
              >
                <CustomText style={styles.MoreText}>More Tournaments</CustomText>
              </CustomTouchable>
            </CustomView>
          </>
        )

        : null

  )
}
