import React, { FunctionComponent, memo } from 'react'
import { Text, View } from 'react-native'

import { CardView } from '../../card-view'
import { CustomImage } from '../../custom-image'
import { LinearGradientProgress } from '../../linear-gradient-progress'
import { Tooltip } from '../../tooltip'
import { convertNumberToCommasKLC, images } from '@utils'
import { useTheme } from '@theme'
import { GameVariants } from '@constants'
import Presets from './sng-list-compact-item.presets'

import { SngListCompactItemProps } from './sng-list-compact-item.props'
import { makeStyles } from './sng-list-compact-item.styles'

const SngListCompactItemComponent: FunctionComponent<SngListCompactItemProps> = (props) => {
  const { tourney, onPress } = props
  const {
    winAmount,
    playerCount,
    buyIn,
    status,
    tourneyMaxPlayers,
    timerTournament,
    firstRankPrize,
    gameId,
    isEntryTicket,
    isPrizeTicket,
    prizeTicketsCount,
    timerTournamentEndLevel = 4
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const progress = (playerCount / tourneyMaxPlayers) * 100
  const singularCheck = (check) => (check ? 's' : '')

  const getSpotText = () => {
    if ([1, 9, 11].includes(+status)) {
      const remainingPlayersCount = tourneyMaxPlayers - playerCount
      return `${remainingPlayersCount} spot${singularCheck(remainingPlayersCount > 1)} left`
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

  if (![1, 9, 11].includes(+status)) {
    return null
  }

  return (
    <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={() => onPress(tourney)} shadowRatio={0}>
      <View style={styles.UserInfoContainer}>
        <View style={styles.CenterSpacedRow}>
          <Text numberOfLines={1} style={styles.EntryTitle}>Prize Pool</Text>
          <Text style={styles.EntryTitle}>Entry</Text>
        </View>
        <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
          <View style={styles.IconRowWrapper}>
            <CustomImage source={images['image_small_cup_icon']} style={styles.ContentIcon}/>
            {isPrizeTicket ? (
              <View style={styles.CenterRow}>
                <Text style={styles.ContentValue}>{prizeTicketsCount || ''}</Text>
                <CustomImage source={images['image_prize_ticket_icon']} style={[styles.ContentIcon, styles.TicketAlignment]}/>
              </View>
            ) : (
              <Text style={styles.ContentValue}>₹{convertNumberToCommasKLC(winAmount, true, false, true)}</Text>
            )}
          </View>
          {isEntryTicket ? (
            <View style={styles.IconRowWrapper}>
              <CustomImage style={styles.CashIcon} source={images['image_ticket_icon']} />
              <Text style={styles.BuyInTicketValue}>(Ticket)</Text>
            </View>
          ) : (
            <View style={styles.IconRowWrapperEntry}>
              <Text style={styles.BuyInValue}>
                ₹{convertNumberToCommasKLC(buyIn, true, false, true)}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.ProgressContainer}>
          <LinearGradientProgress
            width={170}
            progress={progress}
            startColor={colors.palette.orangeE62}
            endColor={colors.palette.red103}
          />
          <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
            <Text style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</Text>
            <Text style={styles.EntryTitle}>{`${playerCount}/${tourneyMaxPlayers}`}</Text>
          </View>
        </View>
      </View>
      <View style={[styles.CenterSpacedRow, styles.Footer]}>
        <View style={styles.FooterInfoContainer}>
          <View style={[styles.IconRowWrapper, styles.FirstPrizeContainer]}>
            {toolTip(() => (
              <View style={styles.Row}>
                <CustomImage
                  style={styles.PlayerIcon}
                  source={images[timerTournament ? 'image_time_bomb' : 'image_first_position_win']}
                />
                <Text style={styles.FooterValueText}>{timerTournament ? 'Time Bomb' : `₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</Text>
              </View>
            ), {
              text: timerTournament ? `Tournament ends after ${timerTournamentEndLevel}th level` : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`,
              height: 40,
              width: 190
            })}
          </View>
        </View>
        <View style={[styles.GameTypeBadge, Presets[gameId]]}>
          <Text style={styles.GameTypeBadgeText}>{GameVariants[gameId] ? GameVariants[gameId].toUpperCase() : GameVariants[0].toUpperCase()}</Text>
        </View>
      </View>
    </CardView>
  )
}

export const SngListCompactItem = memo(SngListCompactItemComponent)
