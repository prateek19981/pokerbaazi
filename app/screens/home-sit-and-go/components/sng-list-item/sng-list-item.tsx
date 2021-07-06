import React, { FunctionComponent as Component, memo } from 'react'
import { GestureResponderEvent, Text, View } from 'react-native'
import { styles } from './sng-list-item.styles'

import { CardView, CustomImage, LinearGradientProgress } from '@components'
import { TourneyListPresets, TOURNEY_LIST_STATUS } from '@constants'
import { Device, convertNumberToCommasKLC, images, getSplitDateTime, getDateDiffInMiliseconds, getMillis, DATE_FORMAT } from '@utils'
import { colors } from '@theme'

export interface SngListItemProps {
  preset?: string
  totalValue?: number
  totalPlayersCount?: number
  minBuyInValue?: number
  startTime?: string
  registrationAvailability?: string
  onViewTapped?: (e: GestureResponderEvent) => boolean
  onPress?: () => void
  showTicket?: boolean
  maxPlayers?: number
  tournamentMaxPlayers?: number
  remainingPlayersCount?: number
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
    showTicket = true,
    maxPlayers = 4,
    tournamentMaxPlayers = 4,
    remainingPlayersCount = 0
  } = props

  const progress = ((tournamentMaxPlayers - remainingPlayersCount) / tournamentMaxPlayers) * 100

  const timeDifference = getDateDiffInMiliseconds(Date.now(), getMillis(startTime, DATE_FORMAT.MMM_DD_YYYY_HHmm))
  const [remainsDays, remainsHours, remainsMins] = (startTime)
    ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1))
    : []

  const getSpotText = () => {
    if (+preset === 8) {
      return `${remainingPlayersCount} spots left`
    } else if (+preset === 1) {
      return `Starts when ${remainingPlayersCount} players join`
    } else if (+preset === 3) {
      const hrs = remainsHours > 0 ? `${remainsHours}h ` : ''
      const mins = remainsMins > 0 ? `${remainsMins}m ` : '0m'
      return `Running since ${hrs}${mins}`
    }
    return ''
  }

  return (
    <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={onPress} shadowRatio={0}>
      <View style={styles.UserInfoContainer}>
        <View style={styles.CenterSpacedRow}>
          <Text style={styles.EntryTitle}>Prize Pool</Text>
          <Text style={styles.EntryTitle}>Entry</Text>
        </View>
        <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
          <View style={styles.IconRowWrapper}>
            <CustomImage source={images['image_small_cup_icon']} style={styles.ContentIcon}/>
            <Text style={styles.ContentValue}>₹{convertNumberToCommasKLC(totalValue, true, false, true)}</Text>
          </View>
          <View style={styles.IconRowWrapper}>
            <CustomImage
              style={styles.CashIcon}
              source={images['image_cash_games_buyIn_icon']}
            />
            <Text style={styles.BuyInValue}>
              ₹{convertNumberToCommasKLC(minBuyInValue, true, false, true)}
            </Text>
          </View>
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
            <Text style={styles.EntryTitle}>{`${(tournamentMaxPlayers - remainingPlayersCount)}/${tournamentMaxPlayers}`}</Text>
          </View>
        </View>
      </View>
      <View style={[styles.CenterSpacedRow, styles.Footer]}>
        <View style={styles.FooterInfoContainer}>
          <View style={[styles.IconRowWrapper, styles.Flex]}>
            <CustomImage
              style={styles.PlayerIcon}
              source={images['image_first_position_win']}
            />
            <Text style={styles.FooterValueText}>{totalPlayersCount}</Text>
          </View>
          <View style={[styles.IconRowWrapper, styles.Flex]}>
            <CustomImage
              style={styles.PlayerIcon}
              source={images['image_player']}
            />
            <Text style={styles.FooterValueText}>{`${maxPlayers}-Max`}</Text>
          </View>
        </View>
        <View
          style={[
            styles.RegistrationTextContainer,
            { backgroundColor: TourneyListPresets[preset]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor },
          ]}
        >
          <Text style={styles.RegistrationText}>{TourneyListPresets[preset]?.registrationAvailability || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</Text>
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
  )
}

export const SngListItem = memo(SngListItemComponent)
