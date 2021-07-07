import React, { FunctionComponent as Component, memo } from 'react'
import { GestureResponderEvent, Text, View } from 'react-native'
import { styles } from './sng-list-item.styles'
// import Presets from '../../../../components/tourney-list-item/tourney-list-item.presets'
import { CardView, CustomImage, LinearGradientProgress, Tooltip } from '@components'
import { Device, convertNumberToCommasKLC, images, getDateDiffInMiliseconds, getSplitDateTime, getMillis, DATE_FORMAT } from '@utils'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { TOURNEY_LIST_STATUS, TourneyListPresets } from '@constants'

const speedIcon = (speed = 0) => {
  switch (speed) {
    case 1: return 'image_sng_turbo_speed'
    case 2: return 'image_sng_hyper_turbo_speed'
    default: return 'image_sng_regular_speed'
  }
}

export interface SngListItemProps {
  preset?: string
  totalValue?: number
  totalPlayersCount?: number
  minBuyInValue?: number
  startTime?: string
  registrationAvailability?: string
  onViewTapped?: (e: GestureResponderEvent) => boolean
  onPress?: () => void
  maxPlayers?: number
  tournamentMaxPlayers?: number
  remainingPlayersCount?: number
  timerTournament?: boolean
  speed?: number
  firstRankPrize?: number
  gameId?: number
  isEntryTicket?: boolean
  isPrizeTicket?: boolean
  prizeTicketsCount?: number
}

const SngListItemComponent: Component<SngListItemProps> = (
  props,
) => {
  const {
    totalValue = 15,
    totalPlayersCount = 564,
    minBuyInValue = 5.5,
    startTime,
    preset = 0,
    onViewTapped,
    onPress,
    maxPlayers = 4,
    tournamentMaxPlayers = 4,
    remainingPlayersCount = 0,
    timerTournament = false,
    speed = 0,
    firstRankPrize = 1,
    gameId = 0,
    isEntryTicket = false,
    isPrizeTicket = false,
    prizeTicketsCount = 0
  } = props

  const progress = (totalPlayersCount / tournamentMaxPlayers) * 100

  const timeDifference = getDateDiffInMiliseconds(Date.now(), getMillis(startTime, DATE_FORMAT.MMM_DD_YYYY_HHmm))
  const [remainsDays, remainsHours, remainsMins] = (startTime)
    ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1))
    : []

  const getSpotText = () => {
    if (+preset === 8) {
      const remainingPlayersCount = tournamentMaxPlayers - totalPlayersCount
      const singularCheck = remainingPlayersCount > 1 ? 's' : ''
      return `${remainingPlayersCount} spot${singularCheck} left`
    } else if (+preset === 1) {
      const singularCheck = remainingPlayersCount > 1 ? 's' : ''
      return `Starts when ${remainingPlayersCount} player${singularCheck} join`
    } else if (+preset === 3) {
      const hrs = remainsHours > 0 ? `${remainsHours}h ` : ''
      const mins = remainsMins > 0 ? `${remainsMins}m ` : '0m'
      return `Running since ${hrs}${mins}`
    }
    return ''
  }

  const toolTip = (child = () => (<View/>), data) => {
    const { text, height, width } = data
    return (
      <Tooltip
        skipAndroidStatusBar={true}
        pointerColor={colors.palette.black}
        containerStyle={{}}
        backgroundColor={colors.palette.black}
        overlayColor={colors.palette.transparent}
        popover={<Text style={styles.ToolTipText}>{text}</Text>}
        height={height}
        width={width}
        toggleOnPress={true}
      >
        {child()}
      </Tooltip>
    )
  }

  return (
    <View>
      <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={onPress} shadowRatio={0}>
        <View style={styles.UserInfoContainer}>
          <View style={styles.CenterSpacedRow}>
            <Text style={styles.EntryTitle}>Prize Pool</Text>
            <Text style={styles.EntryTitle}>Entry</Text>
          </View>
          <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
            <View style={styles.IconRowWrapper}>
              <CustomImage source={images['image_small_cup_icon']} style={styles.ContentIcon}/>
              {isPrizeTicket ? (
                <View style={styles.CenterRow}>
                  <Text style={styles.ContentValue}>{prizeTicketsCount}</Text>
                  <CustomImage source={images['image_prize_ticket_icon']} style={[styles.ContentIcon, styles.TicketAlignment]}/>
                </View>
              ) : (
                <Text style={styles.ContentValue}>₹{convertNumberToCommasKLC(totalValue, true, false, true)}</Text>
              )}
            </View>
            {isEntryTicket ? (
              <View style={styles.IconRowWrapper}>
                <CustomImage style={styles.CashIcon} source={images['image_ticket_icon']} />
                <Text style={styles.BuyInValue}>(Ticket)</Text>
              </View>
            ) : (
              <View style={styles.IconRowWrapper}>
                <CustomImage
                  style={styles.CashIcon}
                  source={images['image_cash_games_buyIn_icon']}
                />
                <Text style={styles.BuyInValue}>
                  ₹{convertNumberToCommasKLC(minBuyInValue, true, false, true)}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.ProgressContainer}>
            <LinearGradientProgress
              width={Device.screenWidth - 60}
              progress={progress}
              startColor={colors.palette.orangeE62}
              endColor={colors.palette.red103}
            />
            <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
              <Text style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</Text>
              <Text style={styles.EntryTitle}>{`${totalPlayersCount}/${tournamentMaxPlayers}`}</Text>
            </View>
          </View>
        </View>
        <View style={[styles.CenterSpacedRow, styles.Footer]}>
          <View style={styles.FooterInfoContainer}>
            <View style={[styles.IconRowWrapper, styles.Flex]}>
              {toolTip(() => (
                <View style={styles.Row}>
                  <CustomImage
                    style={styles.PlayerIcon}
                    source={images[timerTournament ? 'image_time_bomb' : 'image_first_position_win']}
                  />
                  <Text style={styles.FooterValueText}>{timerTournament ? 'Time Bomb' : firstRankPrize}</Text>
                </View>
              ), {
                text: timerTournament ? 'Time Bomb' : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, true, false, true)}`,
                height: 40,
                width: 130
              })}
            </View>
            <View style={[styles.IconRowWrapper, styles.Flex]}>
              {toolTip(() => (
                <View style={styles.Row}>
                  <CustomImage
                    style={styles.PlayerIcon}
                    source={images['image_player']}
                  />
                  <Text style={styles.FooterValueText}>{`${maxPlayers}-Max`}</Text>
                </View>
              ), {
                text: `${maxPlayers} Maximum player per table`,
                height: 40,
                width: 170
              })}
            </View>
            <View style={[styles.IconRowWrapper, styles.Flex]}>
              {toolTip(() => (
                <CustomImage
                  style={styles.PlayerIcon}
                  source={images[speedIcon(speed)]}
                />
              ), {
                text: 'Blinds increase every 6 mins',
                height: 40,
                width: 170
              })}
            </View>
          </View>
          <View
            style={[
              styles.RegistrationTextContainer,
              { backgroundColor: TourneyListPresets[preset]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor },
            ]}
          >
            <Text style={styles.RegistrationText}>{TourneyListPresets[preset]?.label || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</Text>
            <View style={styles.ArrowWrapper}>
              <View
                style={styles.Arrow}
                hitSlop={styles.ArrowPosition}
                onStartShouldSetResponder={onViewTapped}
              />
            </View>
          </View>
        </View>
      </CardView>
      {[2, 17].includes(gameId) && (
        <View style={styles.GameTypeBadge}>
          <Text style={styles.GameTypeBadgeText}>{translate(`gameVariants.variant-${gameId}`).toUpperCase()}</Text>
        </View>
      )}
    </View>
  )
}

export const SngListItem = memo(SngListItemComponent)
