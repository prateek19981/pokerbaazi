import { CashierTransactionListItem, CustomImage, CustomLottieView, CustomView } from '@components'
import { TOURNAMENT_SUB_TYPES, TransactionType } from '@constants'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './tournament-list-item.styles'

import { getImage, Lotties } from '@assets'
import { AicSavingStrip } from '../aic-saving-strip'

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
    let imageSource = ''
    if (rank === 1) imageSource = 'image_first_rank'
    else if (rank === 2) imageSource = 'image_second_rank'
    else if (rank === 3) imageSource = 'image_third_rank'
    return (
      <CustomImage source={getImage(imageSource)} style={styles.TournamentRankBadge} />
    )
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
        amountBeforeDiscount={transaction.buyInSaved ? +cashierTransactionListItemData.amountText + transaction.buyInSaved : 0}
      />
      {!!transaction.buyInSaved && <AicSavingStrip primartText={'ALL-IN CLUB'} secondaryText={'Buy-In Saved:'} amount={transaction.buyInSaved} showNotch={false} containerStyle={styles.AicStripStyle}/>}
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
