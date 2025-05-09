import React, { JSX, useState } from 'react'

import { CardView, CashierTransactionListItem, CustomImage, CustomLottieView, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import { PRIZE_TYPES, TOURNAMENT_BUY_IN_KEYS, TOURNAMENT_SUB_TYPES, TransactionType } from '@constants'
import { getImage, Lotties, SVGS } from '@assets'
import { convertNumberToCommasKLC } from '@utils'

import { TransactionStatusBreakup } from '../../../cashier-transactions-v2/components/transaction-status-breakup/transaction-status-breakup'
import { TransactionId } from '../transaction-id'
import { makeStyles } from './tourney-details.styles'
import { AicSavingStrip } from '../../../cashier-transactions-v2/components/aic-saving-strip'
import RgInfoModal from '../../../responsible-gaming/components/rg-info-modal/rg-info-modal'

export const TourneyDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, transaction, statusConfig, transactionType, cashierTransactionListItemData, onReportIssues, navigateToTournament } = props

  const { transType } = transaction
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION

  const {
    tournamentRank,
    tournamentTotalEntries,
    tournamentTotalBuyIn,
    tournamentTotalBuyInCount,
    tournamentTicketSource,
    amount,
    prizePool,
    promoDeduction,
    actualWin
  } = transactionDetails

  const isTourneyRefund =
    transactionType === TransactionType.TOURNEY_WIN_REFUND || transactionDetails.subTypeKey === TransactionType.TOURNEY_WIN_REFUND
  const isTourneyWin = transType === TOURNAMENT_SUB_TYPES.WIN || transType === TransactionType.TOURNEY_WIN_REFUND
  const isTournamentBuyIn = TOURNAMENT_BUY_IN_KEYS.find((value) => transType === value) !== undefined // transType === 'buy_in' || transType === 'rebuy_in'

  const tournamentDisplayEndTime = new Date(transactionDetails.displayEndTime)
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)

  const openRgInfoModal = (): void => {
    setIsInfoModalVisible(true)
  }

  const renderTournamentRankBadge = (rank: number): JSX.Element | null => {
    if (rank > 3 || rank < 1) return null
    return (
      <CustomView style={styles.TournamentRankBadge}>
        {rank === 1 ? <SVGS.FirstRank /> : rank === 2 ? <SVGS.SecondRank /> : <SVGS.ThirdRank />}
      </CustomView>
    )
  }

  const isBubbleRefund = transaction?.transType === TOURNAMENT_SUB_TYPES.BUBBLE_REFUND

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          amountType={cashierTransactionListItemData.amountType}
          amountBeforeDiscount={transactionDetails.buyInSaved ? +cashierTransactionListItemData.amountText + transaction.buyInSaved : 0}
          transaction={transaction}
        />

        {!!transactionDetails.buyInSaved && <AicSavingStrip primartText={'ALL-IN CLUB'} secondaryText={'Buy-In Saved:'} amount={transactionDetails.buyInSaved} showNotch={false} containerStyle={styles.AicStripStyle}/>}

        {isTourneyRefund
          ? (
            <CustomView style={styles.TransactionStatusBreakupContainer}>
              <TransactionStatusBreakup data={statusConfig} transaction={transaction} StatusTextStyle={styles.StatusTextStyle} />
            </CustomView>
          )
          : null}

        {isTourneyRefund && transaction.transType !== 'bounty_win' && (
          <CustomView style={styles.TourneyDetailsContainer}>
            {(!!tournamentTotalBuyIn || isTournamentBuyIn || (!!tournamentTicketSource && tournamentTicketSource !== 'BuyIn' && isTourneyWin)) && (
              <CustomView style={styles.BuyInDetailsContainer}>
                { !!tournamentTicketSource && tournamentTicketSource !== 'BuyIn' && isTourneyWin && (
                  <>
                    <CustomView style={styles.TourneyTickets}>
                      <SVGS.TicketIcon />
                      <CustomView style={styles.TourneyTicketDetails}>
                        <CustomText style={styles.TourneyTicketSubHeading}>{'Registered with ticket'}</CustomText>
                        <CustomText style={styles.TourneyDetailsHeading}>
                          {'Ticket source: '}
                          <CustomText style={styles.TourneyTicketSourceValue}>{tournamentTicketSource}</CustomText>
                        </CustomText>
                      </CustomView>
                    </CustomView>
                    {!!tournamentTotalBuyIn && (
                      <CustomText ellipsizeMode="clip" numberOfLines={1} style={[styles.TourneySeparator, styles.MarginTop]}>
                        ------------------------------------------------------------------------------------------------------------------------------
                      </CustomText>
                    )}
                  </>
                )}
                {(!!tournamentTotalBuyIn || isTournamentBuyIn) && (
                  <CustomView style={[styles.TourneyBuyIn, styles.MarginTop]}>
                    <SVGS.Coins />
                    <CustomView style={styles.BuyInDetails}>
                      <CustomText style={styles.TourneyDetailsValue}>
                        {'₹'}
                        {isTournamentBuyIn ? amount : tournamentTotalBuyIn}
                      </CustomText>
                      <CustomText style={styles.TourneyDetailsHeading}>
                        {isTournamentBuyIn && statusConfig.dropDownList?.length > 0
                          ? statusConfig.dropDownList[0].label
                          : `${tournamentTicketSource !== 'BuyIn' ? 'Re-entries/Re-buy' : 'My Buy-In'} ${
                            tournamentTotalBuyInCount > 1 ? ' (x' + tournamentTotalBuyInCount + ')' : ''
                          }`}
                      </CustomText>
                    </CustomView>
                  </CustomView>
                )}
              </CustomView>
            )}
            {!isTournamentBuyIn && !isBubbleRefund && (
              <CustomView style={[styles.MyWinningsContainer, (!transactionDetails.promoDeduction && styles.MyWinningsContainerNoPromo)]}>
                <CustomView style={styles.MyWinningsSubContainer}>
                  <SVGS.CashierMoney />
                  <CustomView style={styles.MyWinningDetails}>
                    <CustomText style={styles.TourneyDetailsValue}>
                      {'₹'}
                      {+transactionDetails.promoDeduction > 0 ? actualWin : amount}
                    </CustomText>
                    <CustomText style={styles.TourneyDetailsHeading}>
                      {isTourneyWin ? (isReward ? 'My Rewards' : 'My Winnings') : 'Refund Amount'}
                    </CustomText>
                  </CustomView>
                </CustomView>
                {!!transactionDetails.promoDeduction && (
                  <>
                    <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
                      ------------------------------------------------------------------------------------------------------------------------------
                    </CustomText>
                    <CustomView style={styles.BottomContainer}>
                      <CustomView style={styles.TotalWinningContainer}>
                        <CustomText style={styles.TotalWinningText}>Total Winning</CustomText>
                        <CustomText style={styles.TotalWinningVal}>{'₹'}{amount}</CustomText>
                      </CustomView>
                      <CustomView style={styles.PromoBuyInDeductionContainer}>
                        <CustomView style={styles.MiddleContainer}>
                          <CustomText style={styles.TotalWinningText}>AIC Discount/Free Ticket Deduction</CustomText>
                          <CustomTouchableOpacity onPress={openRgInfoModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                            <CustomImage style={styles.DayLimitInfoIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.grey646} />
                          </CustomTouchableOpacity>

                        </CustomView>
                        <CustomText style={styles.TotalWinningVal}>-{'₹'}{promoDeduction}</CustomText>
                      </CustomView>
                      <CustomView style={styles.NetWinningContainer}>
                        <CustomText style={styles.NetWinningText}>Net Winning</CustomText>
                        <CustomText style={styles.NetWinningText}>{'₹'}{actualWin}</CustomText>
                      </CustomView>
                    </CustomView>
                  </>
                )}
              </CustomView>
            )}

            {isBubbleRefund && !!tournamentRank && (
              <CustomView style={styles.MyRankContainer}>
                <SVGS.Rank />
                <CustomView style={styles.MyRankDetails}>
                  <CustomText style={styles.TourneyDetailsValue}>
                    {'#'}
                    {tournamentRank}
                  </CustomText>
                  <CustomText style={styles.TourneyDetailsHeading}>{'My Rank'}</CustomText>
                </CustomView>
              </CustomView>)}

            {!!tournamentTotalEntries && !!tournamentRank && !!prizePool && !isBubbleRefund && (
              <CustomView style={styles.TourneyItemsContainer}>
                <CustomView style={[styles.TourneyItems, styles.TotalEntries]}>
                  <SVGS.IcPlayer style={[styles.TourneyItemsIcon, styles.marginImage]} />
                  <CustomText style={styles.TourneyDetailsValue}>{tournamentTotalEntries}</CustomText>
                  <CustomText style={styles.TourneyDetailsSubHeading}>{'Total Entries'}</CustomText>
                </CustomView>
                <CustomView style={styles.TourneyItemsGap} />
                <CustomView style={[styles.TourneyItems, styles.MyRank]}>
                  <SVGS.Rank style={styles.TourneyItemsIcon} />
                  <CustomText style={styles.TourneyDetailsValue}>
                    {'#'}
                    {tournamentRank}
                  </CustomText>
                  <CustomText style={styles.TourneyDetailsSubHeading}>{'My Rank'}</CustomText>
                  {renderTournamentRankBadge(Number(tournamentRank))}
                  {tournamentRank > 0 && tournamentRank < 4 && (
                    <CustomView style={styles.ConfettiLottieContainer}>
                      <CustomLottieView source={Lotties.ConfettiLottie} style={styles.ConfettiLottie} autoPlay={true} loop={false} />
                    </CustomView>
                  )}
                </CustomView>
                <CustomView style={styles.TourneyItemsGap} />
                <CustomView style={[styles.TourneyItems, styles.PrizePool]}>
                  <SVGS.Trophy style={[styles.TourneyItemsIcon, styles.marginImage]} />
                  <CustomText style={styles.TourneyDetailsValue}>
                    {'₹'}
                    {convertNumberToCommasKLC(prizePool)}
                  </CustomText>
                  <CustomText style={styles.TourneyDetailsSubHeading}>{'Prize Pool'}</CustomText>
                </CustomView>
              </CustomView>
            )}
          </CustomView>
        )}
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
      {isTourneyRefund && tournamentDisplayEndTime.getTime() > Date.now() && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToTournament}>
              <CustomText style={styles.RepeatText}>{'View Tournament Details'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}
      <RgInfoModal
        title="Discount/Free Ticket Deduction"
        subTitle="The value of discounted or free ticket used to enter the tournament will be deducted from the total winnings to show actual payout."
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
      />
    </CustomView>
  )
}
