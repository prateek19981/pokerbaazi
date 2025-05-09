import React from 'react'

import { CustomText, CustomView } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './transaction-status-breakup.styles'
import { PRIZE_TYPES, TOURNAMENT_BUY_IN_KEYS, TOURNAMENT_SUB_TYPES, TransactionType } from '@constants'

type ViewStatusProps = {
  data: any
  transaction: any
  StatusTextStyle?: ObjectType
  isAicTourny?: boolean
}

const BoldedText = ({ text, shouldBeBold, BoldStyle }) => {
  const textArray = text.split(shouldBeBold)
  return (
    <CustomText>
      {textArray.map((item, index) => (
        <CustomText key={`${index}`}>
          {item}
          {index !== textArray.length - 1 && (
            <CustomText style={BoldStyle}>{shouldBeBold}</CustomText>
          )}
        </CustomText>
      ))}
    </CustomText>
  )
}

export const TransactionStatusBreakup = (props: ViewStatusProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const currencySymbol = '₹'
  const { data, transaction, StatusTextStyle, isAicTourny = false } = props

  const isTourneyWin = transaction.transType === TOURNAMENT_SUB_TYPES.WIN || transaction.transType === TransactionType.TOURNEY_WIN_REFUND || transaction.transType === 'bounty_win'
  const isTournamentBuyIn = TOURNAMENT_BUY_IN_KEYS.find((value) => transaction.transType === value) !== undefined
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION || transaction.txnType === TransactionType.REWARDS

  if (!data?.dropDownList || (isTournamentBuyIn && !transaction.tournament)) return null
  const { amount = 0, processingFee = 0, processingFeeRate = 0, winningAmount = 0 } = transaction || {}
  const addIndianLocaleToNumber = (number: number) => number.toLocaleString('en-In')
  return (
    <CustomView>

      { processingFeeRate
        ? <CustomView style={[styles.TournamentWinningContainer, styles.InnerPadding]}>
          <CustomView style={styles.WinningRowContainer}>
            <CustomText style={styles.WinningRowTitle}>Winnings</CustomText>
            <CustomText style={styles.WinningRowValue}>{`${currencySymbol}${addIndianLocaleToNumber(winningAmount)}`}</CustomText>
          </CustomView>
          <CustomView style={styles.ProcessingRowContainer}>
            <CustomText style={styles.WinningRowTitle}>Processing fee {`@${processingFeeRate}`}%</CustomText>
            <CustomText style={styles.WinningRowValue}>{`-${currencySymbol}${addIndianLocaleToNumber(processingFee)}`}</CustomText>
          </CustomView>
          <CustomView style={styles.GreyLine} />
          <CustomView style={styles.NetAmountRowContainer}>
            <CustomText style={styles.NetAmountRowTitle}>Net Amount Paid</CustomText>
            <CustomText style={styles.NetAmountRowValue}>{`${currencySymbol}${addIndianLocaleToNumber(amount)}`}</CustomText>
          </CustomView>
        </CustomView>
        : null}

      <CustomView>
        {
          data.dropDownList.map((item, index) => {
            const subLabel = item.subLabel?.replace('__TOURNAMENT__', transaction.tournament || 'tournament').replace('__SOURCE__', transaction.ticketSource || 'Source').replace('__BOUNS_SOURCE__', transaction.bonusSource) || ''
            return (
              <CustomView
                key={`${item.transType}-${index}`}
                style={[
                  styles.ItemContainer,
                  isReward && styles.RewardBg,
                  isTourneyWin && styles.TourneyWinBg,
                  isAicTourny && styles.YellowBackground
                ]}
              >
                <CustomText style={[styles.SubLabelText, StatusTextStyle]}>
                  <BoldedText
                    text={subLabel}
                    shouldBeBold={
                      transaction.tournament ? (isTourneyWin ? 'Congratulations!' : transaction.tournament) : transaction.bonusSource || 'tournament'
                    }
                    BoldStyle={isTourneyWin ? styles.TourneyCongratsText : styles.BoldText}
                  />
                </CustomText>
              </CustomView>
            )
          })}
      </CustomView>
    </CustomView>
  )
}
