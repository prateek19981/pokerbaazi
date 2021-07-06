import React, { FunctionComponent, memo } from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC, getDate, getTime, images, CustomSvg } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { TourneyListPresets, TOURNEY_LIST_STATUS } from '@constants'

import { CustomImage } from '../custom-image/custom-image'
import { CardView } from '../card-view/card-view'

import { styles } from './tourney-list-item.styles'
import { TourneyListItemProps } from './tourney-list-item.props'

const tournamentCardIconUris = {
  1: images['image_tournament_icon'],
  2: images['image_satellite_icon'],
  3: images['image_bounty_icon'],
  4: images['image_multi_day_icon'],
  5: images['image_timer_icon'],
}

const getTourneyIcon = (tourney) => {
  if (tourney.multiDay !== 0) return 4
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
  } = tourney

  const date = getDate(startTime)
  const time = getTime(startTime)

  return (
    <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={() => onPress(tourney)} shadowRatio={0}>
      <View style={styles.UserInfoContainer}>
        <CustomImage source={tournamentCardIconUris[getTourneyIcon(tourney)]} style={styles.RibbonIcon}/>
        <View style={[styles.ContentContainer, styles.Flex]}>
          <View style={styles.MainContent}>
            <View style={styles.TournamentName}>
              {showNps && <CustomImage source={images['image_nps_mini_logo']} style={styles.NPSIcon}/>}
              <Text numberOfLines={1} style={styles.ContentHeader}>{tourneyName}</Text>
            </View>
            <View style={styles.ContentContainer}>
              <View>
                <CustomImage source={images['image_small_cup_icon']} style={styles.ContentIcon}/>
                <Text style={styles.ContentValue}>{convertNumberToCommasKLC(winAmount, true, false, true)}</Text>
              </View>
              <View>
                <CustomImage
                  style={styles.ContentIcon}
                  source={images['image_cash_games_players_icon']}
                />
                <Text style={styles.ContentValue}>{playerCount}</Text>
              </View>
            </View>

            <View style={styles.BuyInContainer}>
              <Text style={[styles.ContentText, styles.ContentLineHeight, styles.BuyIn]}>{translate('tourney.buyIn')}</Text>
              <View style={styles.BuyInWrapper}>
                <CustomImage style={[styles.ContentIcon, styles.ContentIconPosition]} source={images['image_cash_games_buyIn_icon']} />
                <Text style={[styles.ContentValue, styles.BuyInValue, styles.ContentLineHeight]}>
                  {convertNumberToCommasKLC(buyIn, true, false, true)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.ContentPosition}>
            <Text style={[styles.ContentText, styles.CurrentDate]}>{date}</Text>
            <View style={styles.IconPosition}>
              <CustomSvg.Svg style={styles.CurrentTimeGradient} height="20" width="45">
                <CustomSvg.Defs>
                  <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <CustomSvg.Stop offset="0" stopColor={colors.palette.grey8B} stopOpacity="0.3"/>
                    <CustomSvg.Stop offset="1" stopColor={colors.palette.greyE5} stopOpacity="0.7"/>
                  </CustomSvg.LinearGradient>
                  <Text style={styles.CurrentTime}>{time}</Text>
                </CustomSvg.Defs>
                <CustomSvg.Rect rx={4} ry={4} height="20" width="45" stroke="none" fill="url(#grad)"/>
              </CustomSvg.Svg>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.RegistrationTextContainer,
            { backgroundColor: TourneyListPresets[status]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor },
          ]}
        >
          <Text style={styles.RegistrationText}>{TourneyListPresets[status]?.label || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</Text>
          <View style={styles.ArrowWrapper}>
            <View style={styles.Arrow} hitSlop={styles.ArrowPosition} />
          </View>
        </View>
      </View>
      {
        featured && <View style={styles.GameTypeBadge}>
          <View style={styles.RibbonLower} />
          <CustomImage source={images['image_ribbon_upper']} style={styles.RibbonUpper}/>
          <Text style={[styles.Ribbon, styles.FeaturedText]}>{translate('tourney.featured')}</Text>
        </View>
      }
    </CardView>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
