import React, { FunctionComponent, memo, useMemo } from 'react'
import { View } from 'react-native'
import { TourneyBustOutProps } from './tourney-bust-out.props'
import { styles } from '../../poker-modal-winner-popup.styles'
import { HeaderContainer } from '../header-container/header-container'
import { FooterContainer } from '../footer-container/footer-container'
import { TourneyWinnerInfoDetails } from '../tourney-winner-info-details/tourney-winner-info-details'
import { convertNumberToCommasKLC, images } from '@utils'
import { TourneyTicket } from '../tourney-ticket/tourney-ticket'
import { RankContainer } from '../rank-container/rank-container'
import { colors } from '@theme'

const TourneyBustOutComponent: FunctionComponent<TourneyBustOutProps> = (props) => {
  const { userNickname, avatarImage, winnerData, activeAvatar, avatarExternalImage } = props
  const { tournamentName, participants = 0, winAmount = 0, rank = 0, ticket = null, bounty = 0, gameId, isPlayerBubbleProtected } = winnerData

  const subHeaderTextStyle = useMemo(() => ({ fontSize: 20, color: colors.palette.greyE2 }), [])

  const footerTextStyle = useMemo(() => ({ color: colors.palette.yellowEA7 }), [participants])

  const tourneyDetailsStyle = useMemo(() => ticket ? { backgroundColor: null, borderWidth: 0, marginBottom: -20 } : null, [ticket, participants])

  return (
    <>
      <RankContainer winAmount={winAmount} ticket={ticket} rank={rank} />
      <View style={[styles.PopupContainer, winAmount || ticket ? styles.BustOutCongratulationsContainer : styles.BustOutContainer]}>
        {(winAmount || ticket) && <HeaderContainer headerText={isPlayerBubbleProtected ? 'Bubble Insurance Refunded' : 'You won'} isTicket={!!ticket} />}
        {!!ticket && <TourneyTicket ticket={ticket} gameType={gameId} />}
        <TourneyWinnerInfoDetails
          avatarImage={avatarImage}
          activeAvatar={activeAvatar}
          avatarExternalImage={avatarExternalImage}
          userNickname={userNickname}
          subHeaderText={winAmount && !ticket ? `₹${convertNumberToCommasKLC(winAmount, false, true)}` : ''}
          subHeaderTextStyle={subHeaderTextStyle}
          bounty={!ticket && bounty}
          tourneyDetailsStyle={tourneyDetailsStyle}
          infoImage={images.image_tournament_winner_info}
        />
        <FooterContainer
          subFooterText={participants ? `${convertNumberToCommasKLC(participants, false, true)} Entries` : ''}
          footerText={tournamentName}
          footerTextStyle={footerTextStyle}
        />
      </View>
    </>
  )
}

export const TourneyBustOut = memo(TourneyBustOutComponent)
