import React, { useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { CustomFastText, CustomView, CustomShadowedView } from '@components'
import moment from 'moment'
import { MoneyMakerWinnerTile } from '../money-maker-winner-tile'
import { styles } from './money-maker-listing-card.styles'
import { ACTIVE_AVATAR } from '@constants'
interface MoneyMakerListingCardProps {
  tournamentName: string
  date: string
  winnersList: {
    amount: string;
    userName: string;
    rank: number;
    image: number;
    activeAvatar: ACTIVE_AVATAR;
    avatarExternalImage: string;
    winnerId: number
  }[]
}

export const MoneyMakerListingCard: React.FC<MoneyMakerListingCardProps> = observer((props) => {
  const { tournamentName, date, winnersList } = props

  const renderWinners = useMemo(() => {
    return (
      <CustomView style={styles.WinnersContainer}>
        {winnersList.slice(0, 3).map((winner, ix) => {
          return (
            <MoneyMakerWinnerTile
              key={ix}
              prizeAmount={winner.amount}
              winnerId={winner.winnerId}
              winnerName={winner.userName}
              rank={winner.rank}
              avatarId={winner.image}
              activeAvatar={winner.activeAvatar}
              avatarExternalImage={winner.avatarExternalImage}
            />
          )
        })}
      </CustomView>
    )
  }, [])

  return (
    <CustomShadowedView style={styles.Container}>
      <CustomView style={styles.TitleContainer}>
        <CustomFastText numberOfLines={1} style={styles.TournamentName}>{tournamentName}</CustomFastText>
        <CustomFastText numberOfLines={1} style={styles.Date}>{moment(date).format('Do MMMM')}</CustomFastText>
      </CustomView>
      {renderWinners}
    </CustomShadowedView>
  )
})
