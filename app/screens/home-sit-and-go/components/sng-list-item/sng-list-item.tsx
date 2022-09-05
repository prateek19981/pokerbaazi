import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CardView, CustomImage, CustomText, LinearGradientProgress, Tooltip } from '@components'
import { Device, convertNumberToCommasKLC, images, getSplitDateTime } from '@utils'
import { useTheme } from '@theme'
import { GameVariants, TOURNEY_LIST_STATUS, TourneyListPresets, GAME_ID, GameVariantColorPresets } from '@constants'

import { SngListItemProps } from './sng-list-item.props'
import { makeStyles } from './sng-list-item.styles'

const SngListItemComponent: FunctionComponent<SngListItemProps> = (props) => {
  const { tourney, onViewTapped, onPress, } = props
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
    tourneyName,
    tournamentMinPlayers,
    timerTournamentEndLevel = 4
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const progress = (playerCount / tourneyMaxPlayers) * 100

  const timeDifference = +startTime - +new Date()
  const [, remainsHours, remainsMinutes] = startTime ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1)) : []

  const singularCheck = (check) => (check ? 's' : '')

  const getSpotText = () => {
    if (+status === 8) {
      const remainingPlayersCount = tourneyMaxPlayers - playerCount
      return `${remainingPlayersCount} spot${singularCheck(remainingPlayersCount > 1)} left`
    } else if ([1, 9].includes(+status)) {
      const remainingPlayersCount = tournamentMinPlayers - playerCount
      if (remainingPlayersCount <= 0) {
        return 'Starting soon'
      }
      return `Starts when ${remainingPlayersCount} player${singularCheck(remainingPlayersCount > 1)} join${singularCheck(remainingPlayersCount <= 1)}`
    } else if (+status === 3) {
      const hrs = remainsHours > 0 ? `${remainsHours}h ` : ''
      const minutes = remainsMinutes > 0 ? `${remainsMinutes}m ` : hrs ? '0m' : ''
      return `Running ${minutes ? 'since' : ''} ${hrs}${minutes}`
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

  return (
    <CardView style={styles.ShadowWrapper} isTouchable={true} onPress={() => onPress(tourney)} shadowRatio={0}>
      {[GAME_ID.HOLD_EM, GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(gameId) && (
        <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
          <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] ? GameVariants[gameId].toUpperCase() : GameVariants[0].toUpperCase()}</CustomText>
        </View>
      )}
      <View style={styles.UserInfoContainer}>
        <View style={styles.CenterSpacedRow}>
          <CustomText numberOfLines={1} style={styles.EntryTitle}>{tourneyName}</CustomText>
          <CustomText style={styles.EntryTitle}>Entry</CustomText>
        </View>
        <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
          <View style={styles.IconRowWrapper}>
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
            <View style={styles.IconRowWrapper}>
              <CustomImage style={styles.CashIcon} source={images['image_ticket_icon']} />
              <CustomText style={styles.BuyInTicketValue}>(Ticket)</CustomText>
            </View>
          ) : (
            <View style={styles.IconRowWrapper}>
              <CustomImage
                style={styles.CashIcon}
                source={images['image_cash_games_buyIn_icon']}
              />
              <CustomText style={styles.BuyInValue}>
                ₹{convertNumberToCommasKLC(buyIn, true, false, true)}
              </CustomText>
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
            <CustomText style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</CustomText>
            <CustomText style={styles.EntryTitle}>{`${playerCount}/${tourneyMaxPlayers}`}</CustomText>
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
                <CustomText style={styles.FooterValueText}>{timerTournament ? 'Time Bomb' : `₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</CustomText>
              </View>
            ), {
              text: timerTournament ? `Tournament ends after ${timerTournamentEndLevel}th level` : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`,
              height: 40,
              width: 190
            })}
          </View>
          {/* <View style={[styles.IconRowWrapper, styles.Flex]}> */}
          {/*  {toolTip(() => ( */}
          {/*    <View style={styles.Row}> */}
          {/*      <CustomImage */}
          {/*        style={styles.PlayerIcon} */}
          {/*        source={images['image_player']} */}
          {/*      /> */}
          {/*      <CustomText style={styles.FooterValueText}>{`${maxPlayers}-Max`}</CustomText> */}
          {/*    </View> */}
          {/*  ), { */}
          {/*    text: `${maxPlayers} Maximum player per table`, */}
          {/*    height: 40, */}
          {/*    width: 170 */}
          {/*  })} */}
          {/* </View> */}
          <View style={[styles.IconRowWrapper, styles.Flex]}>
            {toolTip(() => {
              return (<View style={styles.Row}>
                {blindIncrementInterval < 5 && blindIncrementInterval > 0 && (
                  <CustomImage
                    style={styles.SpeedIcon}
                    source={images['image_sng_turbo_speed']}
                  />
                )}
                <CustomImage
                  style={styles.SpeedIcon}
                  source={
                    images[blindIncrementInterval >= 7 || blindIncrementInterval === 0 ? 'image_sng_regular_speed' : 'image_sng_turbo_speed']
                  }
                />
              </View>)
            }, {
              text: `Blinds increase every ${blindIncrementInterval} mins`,
              height: 40,
              width: 170
            })}
          </View>
        </View>
        <View
          style={[
            styles.RegistrationTextContainer,
            { backgroundColor: TourneyListPresets[status]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor },
          ]}
        >
          <CustomText style={styles.RegistrationText}>{TourneyListPresets[status]?.label || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</CustomText>
          <View style={styles.ArrowWrapper}>
            <View style={styles.Arrow} hitSlop={styles.ArrowPosition} onStartShouldSetResponder={onViewTapped} />
          </View>
        </View>
      </View>
    </CardView>
  )
}

export const SngListItem = memo(SngListItemComponent)
