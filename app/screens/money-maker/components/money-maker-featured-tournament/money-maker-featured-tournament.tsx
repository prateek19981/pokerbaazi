
import React, { useCallback, useMemo, useState } from 'react'

import { AnimationType, CustomImage, CustomText, CustomTouchable, CustomView, ReanimatedCarousel } from '@components'
import { config } from '@config'
import { appendTextForSingular, convertNumberToCommasKLC, Device, getDate, getDateDiffInMilliseconds, getTime, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { styles } from './money-maker-featured-tournament.styles'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE, LOBBY_TYPE, TOURNEY_LISTING_STATUS } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'

interface NpsFeaturedTournamentProps {
  sectionTitle?: string
  sectionDesc?: string
  featuredData?: object
  tournamentData?: Array<object>
}

export const MoneyMakerFeaturedTournament: React.FunctionComponent<NpsFeaturedTournamentProps> = (props) => {

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])
  const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])
  const navigation = useNavigation()
  const store = useStores()
  const { moneyMakerConfig } = store.AppStaticConfigStore

  const { sectionTitle = '', sectionDesc = '', featuredData = {}, tournamentData = [{}] } = props
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const { timeHelperTemplate = '', timeHelperTemplateReplaceKey = '' } = store.AppStaticConfigStore.tournamentConfig

  const isPagination =  tournamentData.length > 1
  const onProgressChange = (_, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % tournamentData.length
    setActiveIndex(activeItemIndex)
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={styles.PaginationContainer}>
      {tournamentData.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )

  const getTimeHelperText = (completionTime: number, timeHelperTemplate: string, timeHelperTemplateReplaceKey: string): string => {
    if (completionTime && timeHelperTemplate && timeHelperTemplateReplaceKey && timeHelperTemplate.includes(timeHelperTemplateReplaceKey)) {
      let timeHelperDuration = appendTextForSingular(completionTime, 'min', 's')
      if (completionTime >= 60) {
        const hrs = Math.round(completionTime / 60)
        timeHelperDuration = appendTextForSingular(hrs, 'hr', 's')
      }
      if (timeHelperDuration) {
        return timeHelperTemplate.replace(timeHelperTemplateReplaceKey, timeHelperDuration)
      }
    }
    return ''
  }

  const onMorePress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_TOURNAMENT_LOBBY_CLICKED, store.AuthStore, {
      section_name: sectionTitle,
      cta: 'Visit Tournament Lobby'
    })

    navigation.navigate('HomeTourney', { screen: `TAB${moneyMakerConfig.tab}`, shouldGoBack: true })
  }

  const onCardPress = useCallback((item) => {
    trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_TOURNAMENT_REGISTER_CLICKED, store.AuthStore, { tournament_name: item.tourneyName })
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
          {item?.firstRankPrize > 0 && (
            <CustomView style={styles.RowBetween}>
              <CustomView style={styles.LeftContent}>
                <CustomImage style={styles.FirstPrizeIcon} source={getImage('first_rank_icon_yellow_fill')} />
                <CustomText style={styles.FirstPrizeText}>
                  ₹{convertNumberToCommasKLC(item?.firstRankPrize, true, false, true)}
                </CustomText>
              </CustomView>
              <CustomView style={styles.LeftContent}>
                <CustomText style={styles.TimeHelperText}>
                  {item?.completionTime ? getTimeHelperText(Number(item?.completionTime || 0), timeHelperTemplate, timeHelperTemplateReplaceKey) : ''}
                </CustomText>
              </CustomView>
            </CustomView>
          )}
        </CustomView>

      </CustomTouchable>
    )
  }

  return (
    <CustomView style={styles.FeaturedContainer} testID={'featured-dynamic-banner'}>
      {sectionTitle ?
        <CustomView style={styles.Header}>
          <CustomText style={styles.Title}>{sectionTitle}</CustomText>
          {sectionDesc ? <CustomText style={styles.SubTitle}>{sectionDesc}</CustomText> : null}
        </CustomView>
        : null
      }
      {tournamentData.length > 0 ?
        <ReanimatedCarousel
          enabled={true}
          loop={false}
          width={Device.screenWidth - 32}
          height={isPagination ? 186 : 166}
          autoPlay={false}
          data={tournamentData}
          renderItem={renderItem}
          panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
          onProgressChange={onProgressChange}
        />
        : null}
      {isPagination ? <Pagination/> : null}
      <CustomTouchable
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        style={styles.MoreContainer}
        onPress={onMorePress}
        activeOpacity={activeOpacity}
      >
        <CustomText style={styles.MoreText}>Visit Tournament Lobby</CustomText>
      </CustomTouchable>
    </CustomView>
  )
}
