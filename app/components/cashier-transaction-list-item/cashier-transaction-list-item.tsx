import { CustomImage, CustomText, CustomView, GameTypeBadge, Icon } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './cashier-transaction-list-item.styles'
import { images } from '@utils'
import { translate } from '@translate'

interface CashierTransactionListItemProps {
  title: string
  transactionTime: string
  amountText: string
  amountSubText?: string
  amountType: string
  CustomIcon?: any
  containerStyle?: ObjectType
  isReward?: boolean
  leaderboardDetails?: ObjectType
}

export const CashierTransactionListItem = React.memo((props: CashierTransactionListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { title, transactionTime, amountText, amountSubText, CustomIcon, containerStyle, isReward, amountType, leaderboardDetails } = props

  return (
    <CustomView style={containerStyle}>
      <CustomView style={styles.DetailsContainer}>
        { !!CustomIcon && <CustomIcon style={styles.CustomIcon} /> }
        <CustomView style={styles.Flex1}>
          <CustomView style={styles.Heading}>
            <CustomText style={styles.HeadingText}>{title}</CustomText>
            {leaderboardDetails ? <>
                <CustomImage source={images['image_cash_games_blinds_icon']} style={styles.GameBlindsIcon} />
                <CustomText style={styles.GameBlinds}>{leaderboardDetails.stakes}</CustomText>
                <GameTypeBadge gameId={leaderboardDetails.miniGameTypeId} styles={styles} miniGameTypeIds={leaderboardDetails.miniGameTypeIds} />
              </>
              : <>
                {!!amountSubText && <CustomText style={[styles.AmountText, amountType === '+' && styles.BuyOutColor]}>{amountType}{translate('common.rupee')}{amountText || 0}</CustomText>}
                {isReward && <CustomView style={styles.RewardTag}>
                  <CustomText style={styles.RewardText}>{'Reward'}</CustomText>
                </CustomView>}
              </>
            }
          </CustomView>
          <CustomView style={styles.AmountDetails}>
            <CustomText style={styles.TransactionTimeText}>{transactionTime}</CustomText>
            {!!amountSubText && <CustomText style={styles.ProcessingFeeText}>{amountSubText}</CustomText>}
          </CustomView>
        </CustomView>
        {!amountSubText && <CustomText style={[styles.AmountText, amountType === '+' && styles.BuyOutColor]}>{amountType}{translate('common.rupee')}{amountText}</CustomText>}
      </CustomView>
    </CustomView>
  )
})
