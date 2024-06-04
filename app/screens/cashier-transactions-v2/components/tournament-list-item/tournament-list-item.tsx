import { CashierTransactionListItem, CustomLottieView, CustomView } from '@components'
import { TOURNAMENT_SUB_TYPES, TransactionType } from '@constants'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './tournament-list-item.styles'

import { Lotties, SVGS } from '@assets'

interface TournamentTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
}

export const TournamentListItem = React.memo((props: TournamentTransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, cashierTransactionListItemData } = props

  const TournamentRankBadge = ({ rank }) => {
    const { colors } = useTheme()
    const styles = makeStyles(colors)
    if (rank > 3 || rank < 1) return null
    return (<CustomView style={styles.TournamentRankBadge}>
      {rank === 1 ? <SVGS.FirstRankIcon /> : rank === 2 ? <SVGS.SecondRankIcon /> : <SVGS.ThirdRankIcon />}
    </CustomView>)
  }

  return (
    <>
      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        amountType={cashierTransactionListItemData.amountType}
        isReward={cashierTransactionListItemData.isReward}
      />

      {(transaction.tournament &&
        (transaction.transType === TOURNAMENT_SUB_TYPES.WIN || transaction.transType === TransactionType.TOURNEY_WIN_REFUND)) &&
        (Number(transaction.tournamentRank) > 0 && Number(transaction.tournamentRank) < 4) &&
        <>
          <TournamentRankBadge rank={Number(transaction.tournamentRank)} />
          {<CustomView style={styles.ConfettiLottieContainer}>
            <CustomLottieView source={Lotties.ConfettiLottie} style={styles.ConfettiLottie} autoPlay={true} loop={false} />
          </CustomView>}
        </>
      }

    </>
  )
})
