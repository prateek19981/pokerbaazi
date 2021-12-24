import React, { FunctionComponent, memo } from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC, getDate, getTime, images, CustomSvg } from '@utils'
import { translate } from '@translate'
import { TourneyListPresets, TOURNEY_LIST_STATUS } from '@constants'

import { CustomImage } from '../custom-image'
import { CardView } from '../card-view/card-view'

import { makeStyles } from './tourney-list-item.styles'
import { TourneyListItemProps } from './tourney-list-item.props'
import { useTheme } from '@theme'

const tournamentCardIconUris = {
  1: images['image_tournament_icon'],
  2: images['image_satellite_icon'],
  3: images['image_bounty_icon'],
  4: images['image_multi_day_icon'],
  5: images['image_timer_icon'],
}

const getTourneyIcon = (tourney) => {
  if (tourney.isMultiDay) return 4
  else if (tourney.bountyTournament) return 3
  else if (tourney.timerTournament) return 5
  else if (tourney.parentTournamentId !== 0) return 2
  return 1
}

const TourneyListItemComponent: FunctionComponent<TourneyListItemProps> = (props) => {
  const { tourney, onPress } = props
  const {
    tourneyName = '',
    featured,
    winAmount = 0,
    playerCount = 0,
    buyIn = 0,
    startTime,
    status = 0,
    showNps,
    isEntryTicket,
    isPrizeTicket,
    prizeTicketsCount,
    isMultiDay
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const date = getDate(startTime)
  const time = getTime(startTime)

  const prize = (isMultiDay || !isPrizeTicket)
    ? convertNumberToCommasKLC(winAmount, true, false, true)
    : (prizeTicketsCount || '')

  return (
    <CardView style={styles.Container} isTouchable={true} onPress={() => onPress(tourney)} shadowRatio={0}>
      <View style={styles.SubContainer}>
        <View style={styles.RibbonIconContainer}>
          <CustomImage source={tournamentCardIconUris[getTourneyIcon(tourney)]} style={styles.RibbonIcon}/>
        </View>
        <View style={styles.DetailsContainer}>
          <View style={styles.MainContent}>
            <View style={styles.TournamentName}>
              {showNps && <CustomImage source={images['image_nps_mini_logo']} style={styles.NPSIcon}/>}
              <Text numberOfLines={1} style={styles.TourneyName}>{tourneyName}</Text>
            </View>
            <View style={styles.ContentContainer}>
              <View style={styles.PrizeContainer}>
                <CustomImage source={images['image_small_cup_icon']} style={styles.PrizeCupIcon}/>
                <Text style={styles.PrizeText}>{prize}</Text>
                {isPrizeTicket && !isMultiDay && <CustomImage source={images['image_ticket_icon']} style={styles.PrizeTicketIcon}/>}
              </View>
              <View style={styles.PlayersContainer}>
                <CustomImage style={styles.PlayersIcon} source={images['image_cash_games_players_icon']} />
                <Text style={styles.PlayersCount}>{playerCount}</Text>
              </View>
            </View>

            <View style={styles.BuyInContainer}>
              <Text style={styles.BuyInLabel}>{translate('tourney.buyIn')}:</Text>
              <CustomImage style={styles.BuyInIcon} source={images[isEntryTicket ? 'image_ticket_icon' : 'image_money']} />
              <Text style={isEntryTicket ? styles.BuyInTicketValue : styles.BuyInValue}>
                {isEntryTicket ? `(${translate('tourney.ticket')})` : convertNumberToCommasKLC(buyIn, true, false, true)}
              </Text>
            </View>
          </View>
          <View style={styles.DateTimeContainer}>
            <Text style={styles.DateText}>{date}</Text>
            <CustomSvg.Svg style={styles.TimeGradient} height="20" width="45">
              <CustomSvg.Defs>
                <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                  <CustomSvg.Stop offset="0" stopColor={isDark ? colors.palette.black00 : colors.palette.grey8B} stopOpacity="0.3"/>
                  <CustomSvg.Stop offset="1" stopColor={isDark ? colors.palette.black00 : colors.palette.greyE5} stopOpacity="0.7"/>
                </CustomSvg.LinearGradient>
                <Text style={styles.TimeText}>{time}</Text>
              </CustomSvg.Defs>
              <CustomSvg.Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)"/>
            </CustomSvg.Svg>
          </View>
        </View>
        <View
          style={[
            styles.RegistrationTextContainer,
            { backgroundColor: TourneyListPresets[status]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor },
          ]}
        >
          <Text style={styles.RegistrationText}>{TourneyListPresets[status]?.label || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</Text>
          <View style={styles.Arrow}/>
        </View>
      </View>
      {
        featured && <View style={styles.FeaturedContainer}>
          <View style={styles.RibbonLower} />
          <CustomImage source={images['image_ribbon_upper']} style={styles.RibbonUpper}/>
          <Text style={styles.FeaturedText}>{translate('tourney.featured')}</Text>
        </View>
      }
    </CardView>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
