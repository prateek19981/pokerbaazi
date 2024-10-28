import { getImage } from '@assets'
import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomPressable,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity,
  ReactNativeModal
} from '@components'
import { config } from '@config'
import { GAME_ID, GameVariantColorPresets, GameVariants, TOURNEY_LIST_STATUS, TourneyListPresets } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, getSplitDateTime, images } from '@utils'
import React, { FC, FunctionComponent, JSX, memo, useCallback, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { ARROW_SIZE, makeStyles } from './sng-list-item.styles'

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

interface IGameTypeBadgeProps {
  gameId: number
}

const GameTypeBadge: FC<IGameTypeBadgeProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { gameId } = props

  if (![GAME_ID.HOLD_EM, GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(gameId)) {
    return null
  }
  return (
    <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomFastText style={styles.GameTypeBadgeText}>
        {GameVariants[gameId] ? GameVariants[gameId].toUpperCase() : GameVariants[0].toUpperCase()}
      </CustomFastText>
    </View>
  )
}

interface ISngStatusProps {
  status: TourneyStatusType
}

const SngStatus: FC<ISngStatusProps> = (props) => {
  const { status } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (status === TOURNEY_LIST_STATUS.REGISTERING) {
    return null
  }

  return (
    <View
      style={[
        styles.RegistrationTextContainer,
        {
          backgroundColor: TourneyListPresets[status]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor
        }
      ]}
    >
      <CustomFastText style={styles.RegistrationText}>
        {TourneyListPresets[status]?.label || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}
      </CustomFastText>
    </View>
  )
}

interface ISpeedImageProps {
  blindIncrementInterval: number
}

const SpeedImage: FC<ISpeedImageProps> = (props) => {
  const { blindIncrementInterval } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  let count: number
  if (blindIncrementInterval >= 0 && blindIncrementInterval <= 3) {
    count = 3
  } else if (blindIncrementInterval <= 5) {
    count = 2
  } else {
    count = 1
  }

  return (
    <View style={styles.SpeedIconContainer}>
      {Array(count)
        .fill(0)
        .map(() => (
          <CustomImage style={styles.SpeedIcon} source={getImage('flash_thunderbolt_icon_yellow_fill')} />
        ))}
      {count < 3 &&
        Array(3 - count)
          .fill(0)
          .map(() => <CustomImage style={[styles.SpeedIcon, styles.LessSpeedIcon]} tintColor={colors.palette.black50} source={getImage('flash_thunderbolt_icon_yellow_fill')} />)}
    </View>
  )
}

const TOOLTIP_ADJ = Device.isAndroid ? -40 : -24

interface SngListItemProps {
  tourney: TourneyType
  onPress: (tourney: TourneyType) => void
}

const SngListItemComponent: FunctionComponent<SngListItemProps> = (props) => {
  const { tourney, onPress } = props
  const {
    winAmount,
    playerCount,
    buyIn,
    startTime,
    status,
    tourneyMaxPlayers,
    timerTournament,
    blindIncrementInterval,
    firstRankPrize,
    gameId,
    isEntryTicket,
    isPrizeTicket,
    prizeTicketsCount,
    // tourneyName,
    // tourneyShortName,
    tournamentMinPlayers,
    timerTournamentEndLevel = 4
  } = tourney

  const buyInAmount = `₹${convertNumberToCommasKLC(buyIn, true, false, true)}`

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const progress = (playerCount / tourneyMaxPlayers) * 100

  const timeDifference = +startTime - +new Date()
  const [, remainsHours, remainsMinutes] = startTime ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1)) : []

  const [isToolTipVisible, setToolTipVisible] = useState(false)
  const [toolTipPosition, setToolTipPosition] = useState({ top: 0, left: 0 })
  const toolTipContainerRef = useRef<View>(null)

  const showToolTip = useCallback(() => {
    toolTipContainerRef.current?.measure((_x, _y, _width, height, _pageX, pageY) => {
      setToolTipPosition({
        top: pageY + TOOLTIP_ADJ + height,
        left: 0
      })
      setToolTipVisible(true)
    })
  }, [])

  const hideToolTip = useRef(() => {
    setToolTipVisible(false)
  }).current

  const ToolTipComponent = (): JSX.Element | null =>
    isToolTipVisible
      ? (
        <ReactNativeModal
          isVisible={true}
          onBackdropPress={hideToolTip}
          animationOutTiming={0}
          animationInTiming={300}
          animationIn={'fadeIn'}
          backdropColor={colors.palette.transparent}
          useNativeDriver={true}
        >
          <CustomPressable
            animated={false}
            useRn={false}
            style={[
              styles.ToolTipContainer,
              {
                top: toolTipPosition.top - ARROW_SIZE / 2,
                left: toolTipPosition.left
              }
            ]}
            onPress={hideToolTip}
          >
            <View style={styles.ToolTipArrow} />
            <View style={styles.ToolTipContentContainer}>
              <View style={styles.ToolTipContent}>
                <CustomFastText style={styles.DealBadgeTooltipText}>
                  {timerTournament
                    ? `Tournament ends after ${timerTournamentEndLevel}th level`
                    : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}
                </CustomFastText>
                <CustomFastText style={styles.DealBadgeTooltipText}>{`Blinds increase every ${blindIncrementInterval} mins`}</CustomFastText>
              </View>
            </View>
          </CustomPressable>
        </ReactNativeModal>
      )
      : null

  const remainingSpots: string = useMemo((): string => {
    let remainingSpotsText: string = ''
    if (+status === 8) {
      remainingSpotsText = String(tourneyMaxPlayers - playerCount) + ' left'
    } else if ([1, 9].includes(+status)) {
      const spots = tournamentMinPlayers - playerCount
      remainingSpotsText = spots <= 0 ? 'Starting soon' : spots + ' left'
    } else if (+status === 3) {
      const hrs = remainsHours > 0 ? `${remainsHours}h ` : ''
      const minutes = remainsMinutes > 0 ? `${remainsMinutes}m ` : hrs ? '0m' : ''
      remainingSpotsText = `Running ${minutes ? 'since' : ''} ${hrs}${minutes}`
    }
    return `${remainingSpotsText}`
  }, [playerCount, remainsHours, remainsMinutes, status, tournamentMinPlayers, tourneyMaxPlayers])

  return (
    <>
      <Container onPress={() => onPress(tourney)} useRn={true} animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}>
        <CustomShadowedView style={styles.Container}>
          <GameTypeBadge gameId={gameId} />
          <SngStatus status={status} />
          <View style={styles.UserInfoContainer}>
            <View style={styles.CenterSpacedRow}>
              <CustomFastText numberOfLines={1} style={styles.EntryTitle}>
                {'Prize Pool'}
              </CustomFastText>
              <CustomFastText style={styles.EntryTitle}>
                {`Entry${isEntryTicket ? ': ' : ''}`}
                <CustomFastText style={[styles.EntryTitle, styles.EntryTitleTicket]}>{isEntryTicket ? buyInAmount : ''}</CustomFastText>
              </CustomFastText>
            </View>
            <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
              <View style={styles.IconRowWrapper}>
                <CustomImage source={images.image_games_tournament_prize} style={styles.ContentIcon} />
                {isPrizeTicket
                  ? (
                    <View style={styles.CenterRow}>
                      <CustomFastText style={styles.ContentValue}>{prizeTicketsCount || ''}</CustomFastText>
                      <CustomImage source={images.image_prize_ticket_icon} style={[styles.ContentIcon, styles.TicketAlignment]} />
                    </View>
                  )
                  : (
                    <CustomFastText style={styles.ContentValue}>₹{convertNumberToCommasKLC(winAmount, false, true, true)}</CustomFastText>
                  )}
              </View>
              <View style={[styles.IconRowWrapper, styles.IconRowWrapperBuyIn]}>
                <CustomFastText style={styles.BuyInValue}>{isEntryTicket ? 'FREE' : buyInAmount}</CustomFastText>
              </View>
            </View>
          </View>
          <View style={styles.Footer}>
            <View ref={toolTipContainerRef} style={styles.FooterInfoContainer}>
              <TouchableOpacity onPress={showToolTip} style={styles.TouchableLeftContainer} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
                <View style={styles.FirstPrizeIconContainer}>
                  <CustomImage style={styles.PlayerIcon} source={getImage('first_rank_icon_yellow_fill')} />
                  <CustomFastText style={styles.FooterValueText}>
                    {timerTournament ? 'Time Bomb' : `₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}
                  </CustomFastText>
                </View>
                <SpeedImage blindIncrementInterval={blindIncrementInterval} />
              </TouchableOpacity>
            </View>
            <View style={styles.FooterDividerContainer} />
            <View style={styles.SeatsProgressContainer}>
              <View style={styles.SeatProgressTextContainer}>
                <CustomFastText style={styles.SpotsText}>{remainingSpots}</CustomFastText>
                {remainingSpots ? <View style={styles.SpotsTextDivider} /> : null}
                <CustomFastText style={styles.TotalSpotsText}>{`${tourneyMaxPlayers} Spots`}</CustomFastText>
              </View>
              <View style={styles.SeatsProgressOuter}>
                <CustomLinearGradient
                  colors={[colors.palette.orangeE62, colors.palette.red103]}
                  style={[styles.SeatsProgressInner, { width: `${progress}%` }]}
                  useAngle={true}
                  angle={90}
                />
              </View>
            </View>
          </View>
        </CustomShadowedView>
      </Container>
      <ToolTipComponent />
    </>
  )
}

export const SngListItem = memo(SngListItemComponent)
