import React, { FunctionComponent, memo, useCallback, useMemo } from 'react'
import { View } from 'react-native'
import { TourneyRankWinnerProps } from './tourney-rank-winner.props'
import { CustomLottieView } from '@components'
import { styles } from '../../poker-modal-winner-popup.styles'
import { tourneyRankStyles } from './tourney-rank-winner.styles'
import { HeaderContainer } from '../header-container/header-container'
import { FooterContainer } from '../footer-container/footer-container'
import { TourneyWinnerInfoDetails } from '../tourney-winner-info-details/tourney-winner-info-details'
import { convertNumberToCommasKLC, images } from '@utils'
import { RankContainer } from '../rank-container/rank-container'
import { colors } from '@theme'
import { Lotties } from '@assets'

const TourneyRankWinnerComponent: FunctionComponent<TourneyRankWinnerProps> = (props) => {
  const { lottieRef, userNickname, avatarImage, winnerData, isSitNGo = false } = props
  const { tournamentName, participants, winAmount, rank, ticket, bounty = 0 } = winnerData

  const isSitNGoOutOfMoney = useMemo(() => {
    return isSitNGo && !winAmount
  }, [isSitNGo, rank])

  const getLottieSource = useCallback(() => {
    switch (rank) {
      case 1:
        return Lotties.WinnerPopupTRank1
      case 2:
        return Lotties.WinnerPopupTRank2
      default:
        return Lotties.WinnerPopupTRank3
    }
  }, [rank])

  const infoImage = useMemo(() => {
    return images[`image_tournament_winner_info_${rank}`]
  }, [rank])

  const footerTextStyle = useMemo(() => {
    return { color: rank === 1 || isSitNGo ? colors.palette.orange2a : rank === 2 ? colors.palette.whiteDFD : colors.palette.redFCA }
  }, [rank, participants])

  const subHeaderTextStyle = useMemo(() => {
    return {
      color: rank === 1 ? colors.palette.yellow4B9 : rank === 2 ? colors.palette.greyF7 : colors.palette.yellowA8C,
      marginTop: 20,
      marginBottom: 0,
    }
  }, [rank, bounty])

  const bountyTextStyle = useMemo(() => {
    return bounty ? {
      marginTop: 5,
      marginBottom: 1,
      color: rank === 1 ? colors.palette.yellow4B9 : rank === 2 ? colors.palette.greyF7 : colors.palette.yellowA8C,
      fontSize: 10,
    } : null
  }, [bounty])

  const footerStyle = useMemo(() => {
    return !participants ? { marginTop: 10 } : null
  }, [participants])

  return (
    <>
      {isSitNGoOutOfMoney && <RankContainer winAmount={winAmount} rank={rank} ticket={ticket} />}
      {!isSitNGoOutOfMoney && <CustomLottieView ref={lottieRef} onAnimationLoaded={() => lottieRef?.current?.play()} style={tourneyRankStyles.TourneyRank} source={getLottieSource()} autoPlay={false} loop={false} />}
      <View style={[styles.PopupContainer, isSitNGoOutOfMoney && styles.BustOutContainer]}>
        {!!winAmount && <HeaderContainer headerText={'You won'} isTourney={true} />}
        <TourneyWinnerInfoDetails
          avatarImage={avatarImage}
          userNickname={userNickname}
          subHeaderText={winAmount ? `₹${convertNumberToCommasKLC(winAmount, false, true)}` : ''}
          subHeaderTextStyle={subHeaderTextStyle}
          bounty={!ticket && bounty}
          bountyTextStyle={bountyTextStyle}
          infoImage={infoImage}
        />
        <FooterContainer
          subFooterText={participants ? `${participants} Participants` : ``}
          footerText={tournamentName}
          footerTextStyle={footerTextStyle}
          footerStyle={footerStyle}
        />
      </View>
    </>
  )
}

export const TourneyRankWinner = memo(TourneyRankWinnerComponent)
