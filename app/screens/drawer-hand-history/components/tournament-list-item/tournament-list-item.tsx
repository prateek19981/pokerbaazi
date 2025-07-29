import React from 'react'
import { ViewStyle } from 'react-native'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getFormattedPrize, images } from '@utils'
import { colors } from '@theme'
import { CustomFastText, CustomImage, CustomView, DoubleDeckerCard, Icon } from '@components'
import { styles } from './tournament-list-item.styles'
import { HorizontalItemInfo } from '../../../drawer-hand-history/components/horizontal-item-info'
import { VerticalItemInfo } from '../../../drawer-hand-history/components/vertical-item-info'
import { getImage, SVGS } from '@assets'
import { TOURNAMENT_RANKS } from '@constants'
import { TOURNAMENT_PRIZE_TYPE, TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services'

enum CHIP_NAME {
  CASH = 'CASH',
  TICKET = 'TICKET'
}

interface TournamentItemProps {
  rank: number
  buyIn: number
  startGameTime: string
  tournamentName: string
  winLoss: number
  onItemPress
  customStyles: ViewStyle
  mainInfoStyles: ViewStyle
  buyInLabel: string
  winningLabel: string
  isHeader?: boolean
  isTicket?: boolean
  totalNoOfEntries?: number
  tournamentType?: TOURNAMENT_TYPE_MAP
  entryType?: CHIP_NAME
}
const TICKET_ONLY_TOURNAMENTS = [TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT]
export const TournamentListItem = (props: TournamentItemProps) => {
  const {
    rank,
    startGameTime,
    tournamentName,
    winLoss,
    onItemPress,
    customStyles,
    mainInfoStyles,
    winningLabel,
    isHeader = false,
    isTicket,
    totalNoOfEntries = 1,
    tournamentType = TOURNAMENT_TYPE_MAP.DEFAULT,
    entryType = CHIP_NAME.CASH
  } = props
  const isWinning = +winLoss > 0
  const isWinningAmountZero = +winLoss === 0

  const isTicketOnlyTournament = entryType === CHIP_NAME.TICKET
  const isBuyInTypeTicket = TICKET_ONLY_TOURNAMENTS.includes(tournamentType)
  const winType = isBuyInTypeTicket ? TOURNAMENT_PRIZE_TYPE.POINTS : TOURNAMENT_PRIZE_TYPE.MONEY
  const buyInLabel = isBuyInTypeTicket ? 'Ticket' : props.buyInLabel
  const buyIn = isBuyInTypeTicket ? 0 : props.buyIn

  const buyInInfo =
  isTicketOnlyTournament
    ? 'TICKET' :
    totalNoOfEntries > 1
      ? `${convertNumberToCommasKLC(buyIn / totalNoOfEntries, true)}(${totalNoOfEntries})`
      : `${convertNumberToCommasKLC(buyIn, true)}`

  const getBorderWidth = () => {
    if (isWinningAmountZero || isHeader || isTicket) return 0
    return rank <= TOURNAMENT_RANKS.THIRD ? 1 : 0
  }
  const getBorderColor = () => {
    if (isWinningAmountZero || isTicket) return colors.palette.transparent
    switch (rank) {
      case TOURNAMENT_RANKS.FIRST:
        return colors.palette.yellowF7
      case TOURNAMENT_RANKS.SECOND:
        return colors.palette.grayBE
      case TOURNAMENT_RANKS.THIRD:
        return colors.palette.orange43
      default:
        return colors.palette.transparent
    }
  }
  const getBackgroundColor = () => {
    if (isWinningAmountZero || isTicket) return colors.palette.greyF2
    switch (rank) {
      case TOURNAMENT_RANKS.FIRST:
        return colors.palette.orange16
      case TOURNAMENT_RANKS.SECOND:
        return colors.palette.greyE9E
      case TOURNAMENT_RANKS.THIRD:
        return colors.palette.red12
      default:
        return colors.palette.greyF2
    }
  }

  const modifiedCustomStyles: ViewStyle = {
    ...customStyles,
    backgroundColor: getBackgroundColor()
  }
  const modifiedMainInfoStyles: ViewStyle = {
    ...mainInfoStyles,
    borderWidth: getBorderWidth(),
    borderColor: getBorderColor()
  }

  const renderTournamentRankBadge = (rank) => {
    if (rank > TOURNAMENT_RANKS.THIRD || rank < TOURNAMENT_RANKS.FIRST || isWinningAmountZero || isTicket) return null
    return (
      <CustomView style={styles.TournamentRankBadge}>
        <CustomView
          style={
            rank === TOURNAMENT_RANKS.FIRST
              ? styles.GoldTriangle
              : rank === TOURNAMENT_RANKS.SECOND
                ? styles.SilverTriangle
                : rank === TOURNAMENT_RANKS.THIRD
                  ? styles.BronzeTriangle
                  : null
          }
        />
        {rank === TOURNAMENT_RANKS.FIRST ? <SVGS.FirstRank /> : rank === TOURNAMENT_RANKS.SECOND ? <SVGS.SecondRank /> : <SVGS.ThirdRank />}
      </CustomView>
    )
  }

  const TopContainerComponent = () => (
    <CustomView style={styles.TopContainer}>
      {renderTournamentRankBadge(Number(rank))}
      <CustomFastText style={styles.TourneyNameText}>{tournamentName}</CustomFastText>
    </CustomView>
  )
  const MainInfoComponent = () => (
    <CustomView>
      <CustomView style={styles.MainTopContainer}>
        <CustomView style={styles.FlexContainer}>
          <HorizontalItemInfo image={images.image_rank_icon} information={`${convertNumberToCommasKLC(rank, true)}`} label="Rank" />
        </CustomView>
        <CustomFastText style={styles.Date}>{formatDate(startGameTime, DATE_FORMAT.DD_MMM_H_MM_A)}</CustomFastText>
      </CustomView>
      <CustomView style={styles.DividerContainer}>
        <CustomView style={styles.DashedDivider} />
      </CustomView>
      <CustomView style={styles.MainBottomContainer}>
        <CustomView style={styles.FlexContainer}>
          <VerticalItemInfo
            image={isBuyInTypeTicket || isTicketOnlyTournament ? getImage('tournament_ticket') : images.image_cash_new}
            information={buyInInfo}
            label={buyInLabel}
            primaryColor={isTicketOnlyTournament
              ? colors.palette.orange
              : colors.palette.black212}
            secondaryColor={isTicketOnlyTournament ? colors.palette.gold32 : colors.palette.greyDEE}
          />
          <VerticalItemInfo
            icon={
              isTicket
                ? (
                  <CustomImage style={styles.TicketStyle} source={getImage('tournament_icon_satellite')} />
                )
                : isWinningAmountZero
                  ? (
                    <CustomView style={styles.FlexContainer}>
                      <Icon size={10} name={'profit'} color={colors.palette.gre7A7} />
                      <Icon size={10} name={'loss'} color={colors.palette.gre7A7} />
                    </CustomView>
                  )
                  : (
                    <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green0F : colors.palette.redA00} />
                  )
            }
            information={isTicket ? 'TICKET' : `${getFormattedPrize(winLoss, winType)}`}
            label={winningLabel}
            primaryColor={
              isTicket
                ? colors.palette.orange
                : isWinningAmountZero
                  ? colors.palette.black212
                  : isWinning
                    ? colors.palette.green0F
                    : colors.palette.redA80
            }
            secondaryColor={
              isTicket
                ? colors.palette.gold32
                : isWinningAmountZero
                  ? colors.palette.gold32
                  : isWinning
                    ? colors.palette.green12
                    : colors.palette.red1606
            }
          />
        </CustomView>
      </CustomView>
    </CustomView>
  )
  return (
    <DoubleDeckerCard
      topContainerComponent={<TopContainerComponent />}
      mainInfoComponent={<MainInfoComponent />}
      customStyles={modifiedCustomStyles}
      onPress={onItemPress}
      mainInfoStyles={modifiedMainInfoStyles}
    />
  )
}
