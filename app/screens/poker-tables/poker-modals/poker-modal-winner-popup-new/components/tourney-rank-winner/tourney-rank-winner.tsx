import { CustomFastText, CustomImageBackground, CustomTouchableOpacity, IconHeader } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate } from '@utils'
import React, { FC, JSX, memo } from 'react'
import { View } from 'react-native'
import { WinnerDataInterface, WinnerPopupType, WinnerTicket } from '../../../poker-modal-winner-popup/poker-modal-winner-popup.types'
import { styles as ParentStyles } from '../../poker-modal-winner-popup-new.styles'
import { styles } from './tourney-rank-winner.styles'
import { getImage } from '@assets'
import { TOURNAMENT_TYPE_MAP } from '@services'

export interface TourneyRankWinnerProps {
  winnerData: WinnerDataInterface
  onPress: (tourney: WinnerTicket) => void
  multidayWinnerInfo: string
}

const TourneyRankWinnerComponent: FC<TourneyRankWinnerProps> = (props) => {
  const { winnerData, onPress, multidayWinnerInfo } = props
  const isPSLTourney = winnerData?.tournamentType === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const Content = (): JSX.Element | null => {
    if (winnerData.winnerPopupType === WinnerPopupType.TOURNAMENT_WINNER) {
      if (winnerData.ticket?.name) {
        return (
          <>
            {winnerData.isMultiDay
              ?
              <CustomFastText style={styles.FinalText}>You’ve qualified for the Final Event.</CustomFastText>
              : null}
            <CustomTouchableOpacity onPress={() => onPress(winnerData.ticket)}>
              <CustomImageBackground source={getImage('winner_ticket_bg')} style={styles.TicketImage}>
                <View style={styles.TicketInfoContainer}>
                  <CustomFastText style={styles.TournamentNameText} numberOfLines={1}>{winnerData.ticket?.name}</CustomFastText>
                  <CustomFastText style={styles.TournamentDateText}>{formatDate(winnerData.ticket?.date || Date.now(), DATE_FORMAT.Do_MMMM_HH_mm)}</CustomFastText>
                </View>
                <IconHeader
                  onPress={undefined}
                  icon={'header-back'}
                  size={18}
                  color={colors.palette.white}
                  style={styles.Arrow}
                />
              </CustomImageBackground>
            </CustomTouchableOpacity>
            {winnerData.isMultiDay
              ?
              <CustomFastText style={styles.Asterisk}>{multidayWinnerInfo}</CustomFastText>
              : null}
          </>
        )
      } else if (winnerData.winAmount || winnerData.bounty) {
        return (
          <View style={styles.AmountOuterContainer}>
            {winnerData.winAmount
              ? (
                <View style={styles.AmountContainer}>
                  <CustomFastText
                    style={styles.AmountText}
                  >{isPSLTourney ? winnerData.winAmount : `₹${convertNumberToCommasKLC(winnerData.winAmount, false, true)}`}</CustomFastText>
                  <CustomFastText style={styles.AmountLabel}>{isPSLTourney ? 'Points' : 'Prize'}</CustomFastText>
                </View>
              )
              : null}
            {winnerData.winAmount && winnerData.bounty
              ? (
                <View style={styles.PlusContainer}>
                  <CustomFastText style={styles.PlusText}>{'+'}</CustomFastText>
                </View>
              )
              : null}
            {winnerData.bounty
              ? (
                <View style={styles.AmountContainer}>
                  <CustomFastText style={styles.AmountText}>{`₹${convertNumberToCommasKLC(winnerData.bounty, false, true)}`}</CustomFastText>
                  <CustomFastText style={styles.AmountLabel}>{'Bounty Won'}</CustomFastText>
                </View>
              )
              : null}
          </View>
        )
      } else {
        return (
          <View style={[styles.AmountOuterContainer, styles.ThankYouTextContainer]}>
            <CustomFastText style={styles.ThankYouText}>{'Thank you for playing'}</CustomFastText>
          </View>
        )
      }
    }
    return null
  }

  return (
    <View style={ParentStyles.PopupContainer}>
      <Content />
    </View>
  )
}

export const TourneyRankWinner = memo(TourneyRankWinnerComponent)
