import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { GAME_ID, GameVariantColorPresets, GameVariants, TOURNEY_LIST_STATUS, TourneyListPresets } from '@constants'

import {
  AnimationType,
  CustomImage,
  CustomShadowedView,
  CustomText,
  CustomTouchable,
  CustomTouchableOpacity,
} from '../../custom-native-components'
import { LinearGradientProgress } from '../../linear-gradient-progress'
import { Tooltip } from '../../tooltip'
import Presets from './sng-list-compact-item.presets'

import { SngListCompactItemProps } from './sng-list-compact-item.props'
import { makeStyles } from './sng-list-compact-item.styles'

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const SngListCompactItemComponent: FunctionComponent<SngListCompactItemProps> = (props) => {
  const { tourney, onPress, isMyTourney = false } = props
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
        popover={<CustomText style={styles.ToolTipText}>{text}</CustomText>}
        height={height}
        width={width}
        toggleOnPress={true}
      >
        {child()}
      </Tooltip>
    )
  }

  if (!isMyTourney && ![1, 9, 11].includes(+status)) {
    return null
  }

  const testID = `games-lobby-tournaments-sng-horizontal-list-item-${gameId}-${buyIn}`

  return (
    <CustomShadowedView>
      <Container
        testID={testID}
        style={styles.Container}
        useRn={true}
        animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
        onPress={() => onPress(tourney)}
        // unstable_pressDelay={150}
      >
        {isMyTourney && [TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.STARTED].includes(status) && (
          <View style={styles.CompletedBadge}>
            <CustomText style={styles.GameTypeBadgeText}>{TourneyListPresets[status]?.label}</CustomText>
          </View>
        )}
        <View style={styles.UserInfoContainer}>
          <View style={styles.CenterSpacedRow}>
            <CustomText numberOfLines={1} style={styles.EntryTitle}>Prize Pool</CustomText>
            <CustomText style={styles.EntryTitle}>Entry</CustomText>
          </View>
          <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
            <View testID={`${testID}-prize`} style={styles.IconRowWrapper}>
              <CustomImage source={images['image_small_cup_icon']} style={styles.ContentIcon}/>
              {isPrizeTicket ? (
                <View style={styles.CenterRow}>
                  <CustomText style={styles.ContentValue}>{prizeTicketsCount || ''}</CustomText>
                  <CustomImage source={images['image_prize_ticket_icon']} style={[styles.ContentIcon, styles.TicketAlignment]}/>
                </View>
              ) : (
                <CustomText style={styles.ContentValue}>₹{convertNumberToCommasKLC(winAmount, true, false, true)}</CustomText>
              )}
            </View>
            {isEntryTicket ? (
              <View testID={`${testID}-entry-ticket`} style={styles.IconRowWrapper}>
                <CustomImage style={styles.CashIcon} source={images['image_ticket_icon']} />
                <CustomText style={styles.BuyInTicketValue}>(Ticket)</CustomText>
              </View>
            ) : (
              <View testID={`${testID}-buy-in`} style={styles.IconRowWrapperEntry}>
                <CustomText style={styles.BuyInValue}>
                  ₹{convertNumberToCommasKLC(buyIn, true, false, true)}
                </CustomText>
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
              <CustomText style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</CustomText>
              <CustomText style={styles.EntryTitle}>{`${playerCount}/${tourneyMaxPlayers}`}</CustomText>
            </View>
          </View>
        </View>
        <View style={[styles.CenterSpacedRow, styles.Footer]}>
          <View style={styles.FooterInfoContainer}>
            <View style={[styles.IconRowWrapper, styles.FirstPrizeContainer]}>
              {toolTip(() => (
                <View testID={`${testID}-footer-left`} style={styles.Row}>
                  <CustomImage
                    style={styles.PlayerIcon}
                    source={images[timerTournament ? 'image_time_bomb' : 'image_first_position_win']}
                  />
                  <CustomText style={styles.FooterValueText}>{timerTournament ? 'Time Bomb' : `₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</CustomText>
                </View>
              ), {
                text: timerTournament ? `Tournament ends after ${timerTournamentEndLevel}th level` : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`,
                height: 40,
                width: 190
              })}
            </View>
          </View>
          <View style={[styles.GameTypeBadge, Presets[gameId]]}>
            <CustomText testID={`${testID}-mini-game`} style={styles.GameTypeBadgeText}>{GameVariants[gameId] ? GameVariants[gameId] : GameVariants[0]}</CustomText>
          </View>
        </View>
      </Container>
    </CustomShadowedView>
  )
}

export const SngListCompactItem = memo(SngListCompactItemComponent)
