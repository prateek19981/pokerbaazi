import React from 'react'
import { View } from 'react-native'

import { CustomText, CustomView } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './transaction-status-breakup.styles'
import { convertNumberToCommasKLC } from '@utils'
import { PRIZE_TYPES, TOURNAMENT_BUY_IN_KEYS, TransactionType } from '@constants'

type ViewStatusProps = {
  data: any
  transaction: any
  StatusTextStyle?: ObjectType
}

const Dashes = ({ count }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return <>{new Array(count).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.DashedLine} />)}</>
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
  const { data, transaction, StatusTextStyle } = props

  const isTourneyWin = transaction.transType === 'win' || transaction.transType === TransactionType.TOURNEY_WIN_REFUND || transaction.transType === 'bounty_win'
  const isTournamentBuyIn = TOURNAMENT_BUY_IN_KEYS.find((value) => transaction.transType === value) !== undefined
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION || transaction.txnType === TransactionType.REWARDS

  if (!data?.dropDownList || (isTournamentBuyIn && !transaction.tournament)) return null
  const { amount = 0, processingFee = 0, processingFeeRate = 0, winningAmount = 0 } = transaction || {}
  const addIndianLocaleToNumber = (number:number) => {
    return number.toLocaleString('en-In')
  }
  return (
    <CustomView style={styles.ViewStatusInnerContainer}>

      { processingFeeRate ? <CustomView style={[styles.TournamentWinningContainer, styles.InnerPadding]}>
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
      </CustomView> : null}

      <CustomView>
          {
        data.dropDownList.map((item, index) => {
          const subLabel = item.subLabel?.replace('__TOURNAMENT__', transaction.tournament || 'tournament').replace('__SOURCE__', transaction.ticketSource || 'Source').replace('__BOUNS_SOURCE__', transaction.bonusSource) || ''
          return (
              <CustomView key={`${item.transType}-${index}`} style={[styles.ItemContainer, isReward && styles.RewardBg, isTourneyWin && styles.TourneyWinBg]}>
                {/* <CustomView >
                  <CustomView style={item.active ? styles.StatusCircleContainerActive : styles.StatusCircleContainer}>
                    <CustomView style={item.active ? styles.StatusCircleActive : styles.StatusCircle} />
                  </CustomView>
                  {
                    (index < (data.dropDownList.length - 1))
                      ? <CustomView style={styles.DashedLineContainer}><Dashes count={6}/></CustomView>
                      : null
                  }
                </CustomView> */}
                {/* <CustomView style={styles.LabelTextContainer}> */}
                  {/* <CustomText style={item.active ? styles.LabelTextActive : styles.LabelText}>
                    {item.label}
                  </CustomText> */}
                  <CustomText style={[styles.SubLabelText, StatusTextStyle]}>
                    <BoldedText text={subLabel} shouldBeBold={transaction.tournament ? (isTourneyWin ? 'Congratulations!' : transaction.tournament) : transaction.bonusSource} BoldStyle={isTourneyWin ? styles.TourneyCongratsText : styles.BoldText} />
                  </CustomText>
                {/* </CustomView> */}
              </CustomView>
          )
        })}
      </CustomView>
    </CustomView>
  )
}
