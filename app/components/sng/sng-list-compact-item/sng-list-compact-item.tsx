import { GameVariants, TOURNEY_LIST_STATUS, TourneyListPresets } from '@constants'

import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import React, { FunctionComponent, JSX, memo } from 'react'
import { GestureResponderEvent, View } from 'react-native'

import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity
} from '../../custom-native-components'
import { LinearGradientProgress } from '../../linear-gradient-progress'
import { Tooltip } from '../../tooltip'
import Presets from './sng-list-compact-item.presets'

import { makeStyles } from './sng-list-compact-item.styles'

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

interface SngListCompactItemProps {
  tourney: TourneyType
  onPress: (tourney: TourneyType) => void
  onViewTapped?: (e: GestureResponderEvent) => boolean
  isMyTourney?: boolean
}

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

  const progress = ((playerCount || 0) / (tourneyMaxPlayers || 1)) * 100
  const singularCheck = (check: boolean): string => (check ? 's' : '')

  const getSpotText = (): string => {
    if ([1, 9, 11].includes(+status)) {
      const remainingPlayersCount = tourneyMaxPlayers - playerCount
      return `${remainingPlayersCount} spot${singularCheck(remainingPlayersCount > 1)} left`
    }
    return ''
  }

  const toolTip = (child: JSX.Element, data: { text: string; height: number; width: number }): JSX.Element => {
    const { text, height, width } = data
    return (
      <Tooltip
        skipAndroidStatusBar={true}
        pointerColor={colors.palette.black}
        containerStyle={{}}
        backgroundColor={colors.palette.black}
        overlayColor={colors.palette.transparent}
        popover={<CustomFastText style={styles.ToolTipText}>{text}</CustomFastText>}
        height={height}
        width={width}
        toggleOnPress={true}
      >
        {child}
      </Tooltip>
    )
  }

  if (!isMyTourney && ![1, 9, 11].includes(+status)) {
    return null
  }

  const testID = `games-lobby-tournaments-sng-horizontal-list-item-${gameId}-${buyIn}`

  const TooltipContent = (): JSX.Element => (
    <View testID={`${testID}-footer-left`} style={styles.Row}>
      <CustomImage
        style={styles.PlayerIcon}
        source={images[timerTournament ? 'image_time_bomb' : 'image_first_position_win']}
      />
      <CustomFastText style={styles.FooterValueText}>
        {timerTournament ? 'Time Bomb' : `₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}
      </CustomFastText>
    </View>
  )

  const tooltipData = {
    text: timerTournament
      ? `Tournament ends after ${timerTournamentEndLevel}th level`
      : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`,
    height: 40,
    width: 190
  }

  return (
    <Container
      testID={testID}
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={() => onPress(tourney)}
      style={styles.Flex}
    >
      <CustomShadowedView style={styles.Container}>
        {isMyTourney && [TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.STARTED].includes(status) && (
          <View style={styles.CompletedBadge}>
            <CustomFastText style={styles.GameTypeBadgeText}>{TourneyListPresets[status]?.label}</CustomFastText>
          </View>
        )}
        <View style={styles.UserInfoContainer}>
          <View style={styles.CenterSpacedRow}>
            <CustomFastText numberOfLines={1} style={styles.EntryTitle}>
              Prize Pool
            </CustomFastText>
            <CustomFastText style={styles.EntryTitle}>Entry</CustomFastText>
          </View>
          <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
            <View testID={`${testID}-prize`} style={styles.IconRowWrapper}>
              <CustomImage source={images.image_games_tournament_prize} style={styles.ContentIcon} />
              {isPrizeTicket
                ? (
                  <View style={styles.CenterRow}>
                    <CustomFastText style={styles.ContentValue}>{prizeTicketsCount || ''}</CustomFastText>
                    <CustomImage source={images.image_prize_ticket_icon} style={[styles.ContentIcon, styles.TicketAlignment]} />
                  </View>
                )
                : (
                  <CustomFastText style={styles.ContentValue}>₹{convertNumberToCommasKLC(winAmount, true, false, true)}</CustomFastText>
                )}
            </View>
            {isEntryTicket
              ? (
                <View testID={`${testID}-entry-ticket`} style={styles.IconRowWrapper}>
                  <CustomImage style={styles.CashIcon} source={images.image_ticket_icon} />
                  <CustomFastText style={styles.BuyInTicketValue}>(Ticket)</CustomFastText>
                </View>
              )
              : (
                <View testID={`${testID}-buy-in`} style={styles.IconRowWrapperEntry}>
                  <CustomFastText style={styles.BuyInValue}>₹{convertNumberToCommasKLC(buyIn, true, false, true)}</CustomFastText>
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
              <CustomFastText style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</CustomFastText>
              <CustomFastText style={styles.EntryTitle}>{`${playerCount}/${tourneyMaxPlayers}`}</CustomFastText>
            </View>
          </View>
        </View>
        <View style={[styles.CenterSpacedRow, styles.Footer]}>
          <View style={styles.FooterInfoContainer}>
            <View style={[styles.IconRowWrapper, styles.FirstPrizeContainer]}>
              {toolTip(<TooltipContent />, tooltipData)}
            </View>
          </View>
          <View style={[styles.GameTypeBadge, Presets[gameId]]}>
            <CustomFastText testID={`${testID}-mini-game`} style={styles.GameTypeBadgeText}>
              {GameVariants[gameId] ? GameVariants[gameId] : GameVariants[0]}
            </CustomFastText>
          </View>
        </View>
      </CustomShadowedView>
    </Container>
  )
}

export const SngListCompactItem = memo(SngListCompactItemComponent)
