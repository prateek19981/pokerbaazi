import { CustomFastText, CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './cashier-transaction-gameplay-list-item.styles'

import { DATE_FORMAT, getFormattedDate, images, isNumber } from '@utils'
import { BONUS_REWARD_SUB_TYPES, GAME_ID, GameVariantColorPresets, GameVariants } from '@constants'
import BuyInIcon from './assets/buyin_icon.svg'
import BuyOutIcon from './assets/buyout_icon.svg'

import { addCommasToNumber } from '@baazi-games/js-common-utils'
import { ofcGameTypeConfig } from '@screens'
import ClockIcon from './assets/clock-icon.svg'
import WarningIcom from './assets/warning-icon.svg'
import { getImage } from '@assets'

export const GameTypeBadge = React.memo(({ gameId = 1, styles, miniGameTypeIds = [] }: { gameId: GAME_ID; styles: { GameTypeBadge; GameTypeBadgeSuperHoldem; GameTypeBadgeText }; miniGameTypeIds?: any }) => {
  let replaceText
  if (miniGameTypeIds?.length > 1 && (Number(gameId) === 2 || Number(gameId) === 17 || Number(gameId) === 20)) {
    const plo4Text = miniGameTypeIds.find(id => Number(id) === 2) ? '4' : ''
    const plo5Text = miniGameTypeIds.find((id) => (Number(id) === 17)) ? '5' : ''
    const plo6Text = miniGameTypeIds.find((id) => (Number(id) === 20)) ? '6' : ''
    replaceText = 'PLO ' + plo4Text + (plo4Text ? ',' : '') + plo5Text + (plo5Text ? ',' : '') + plo6Text
  }

  return (
    <CustomView style={[styles.GameTypeBadge, GameVariantColorPresets[gameId], gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}>
      <CustomText style={styles.GameTypeBadgeText}>{replaceText || GameVariants[gameId] || GameVariants[1]}</CustomText>
    </CustomView>
  )
})

export const CashierTransactionGameplayListItem = React.memo((props: { containerStyle; transaction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { containerStyle, transaction } = props

  const { buyOut, buyIn, netWinnings, amountType, gameProgressStatus } = transaction

  return (
    <CustomView style={containerStyle}>
      <CustomView style={styles.DetailsContainer}>
        <CustomView style={styles.Flex1}>
          <CustomView style={styles.Heading}>
            <BuyOutIcon style={styles.BuyInIcon} />
            <CustomText style={styles.HeadingText}>{buyOut.action}</CustomText>
            <CustomText style={[styles.AmountText, buyOut.amount > 0 && styles.BuyOutColor]}>{isNumber(buyOut.amount) ? `${buyOut.amount > 0 ? '+' : ''}${'\u20B9'}${addCommasToNumber(buyOut.amount || 0)}` : 'NA'}</CustomText>
          </CustomView>
          {(!!buyOut.date_time || !!buyOut.closing_balance) && isNumber(buyOut.amount) && <CustomView style={styles.AmountDetails}>
            <CustomText style={styles.TransactionTimeText}>{buyOut.date_time ? getFormattedDate(buyOut.date_time, DATE_FORMAT.DD_MMM_H_MM_A) : ''}</CustomText>
            {!!buyOut.closing_balance && <CustomText style={styles.ProcessingFeeText}>Closing Bal. ₹{addCommasToNumber(buyOut.closing_balance) || 0}</CustomText>}
          </CustomView>}
        </CustomView>
      </CustomView>
      <CustomView style={styles.DetailsContainer}>
        <CustomView style={styles.Flex1}>
          <CustomView style={styles.Heading}>
            <BuyInIcon style={styles.BuyInIcon} />
            <CustomText style={styles.HeadingText}>{buyIn.action}</CustomText>
            <CustomText style={styles.AmountText}>{'-'}{'\u20B9'}{addCommasToNumber(buyIn.amount)}</CustomText>
          </CustomView>
          <CustomView style={styles.AmountDetails}>
            <CustomText style={styles.TransactionTimeText}>{getFormattedDate(buyIn.date_time, DATE_FORMAT.DD_MMM_H_MM_A)}</CustomText>
            <CustomText style={styles.ProcessingFeeText}>Closing Bal. ₹{addCommasToNumber(buyIn.closing_balance)}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      {gameProgressStatus === 'ended' && <CustomView style={[styles.NetWinningsContainer, Number(netWinnings) > 0 && amountType === 'credit' && styles.NetWinCase]}>
        <CustomText style={[styles.NetWinningsText, Number(netWinnings) > 0 && amountType === 'credit' && styles.NetWinningsTextPositive]}>{'Net Winnings'}</CustomText>
        <CustomText style={[styles.NetWinningsAmount, Number(netWinnings) > 0 && amountType === 'credit' && styles.NetWinningsPositive, Number(netWinnings) > 0 && amountType === 'debit' && styles.NetWinningsNegative]}>
          {Number(netWinnings) > 0 ? (amountType === 'debit' ? '-' : amountType === 'credit' ? '+' : '') : ''}{'₹'}{addCommasToNumber(netWinnings)}
        </CustomText>
      </CustomView>}
    </CustomView>
  )
})

export const GameplayListItemHeader = React.memo((props: { transaction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction } = props

  const isStuckBuyOut = transaction.gameProgressStatus === 'stuck'
  const { subTypeKey, fantasyGroup } = transaction || {}

  const fantasyGroupContainerStyle = ofcGameTypeConfig[fantasyGroup]
  const isInstantSplash = transaction?.transType === BONUS_REWARD_SUB_TYPES.SPLASH_PAYOUT

  return (
    <CustomView>
      <CustomView style={styles.GameItemContainer}>
        <CustomView style={styles.RowCenter}>
          {subTypeKey === 'ofc'
            ? (
              !!fantasyGroupContainerStyle && (
                <CustomView style={[styles.OfcGameTypeBadge, fantasyGroupContainerStyle]}>
                  <CustomText style={styles.GameTypeBadgeText}>{fantasyGroup}</CustomText>
                </CustomView>
              )
            )
            : (
              <GameTypeBadge gameId={transaction.miniGameTypeId} styles={styles} />
            )}
          <CustomView style={styles.TypeContainer}>
            {subTypeKey === 'all_in_fold'
              ? (
                <CustomImage source={images.image_aof_tag} style={styles.AofTag} resizeMode='stretch' />
              )
              : subTypeKey === 'zoom'
                ? (
                  <CustomView style={styles.ZoomBadge}>
                    <CustomFastText style={styles.GameTypeBadgeText}>SWITCH</CustomFastText>
                  </CustomView>
                )
                : subTypeKey === 'ofc'
                  ? (
                    <CustomView style={styles.StakeContainer}>
                      <CustomText style={styles.OfcRewardsStakeText}>{'OFP'}</CustomText>
                    </CustomView>
                  )
                  : null}
          </CustomView>
        </CustomView>
        {!!transaction.stakes && (
          <CustomView style={styles.RowCenter}>
            <CustomImage source={getImage('blinds_icon')} style={styles.GameBlindsIcon} />
            <CustomText style={styles.GameBlinds}>{transaction.stakes}</CustomText>
          </CustomView>
        )}
      </CustomView>
      {transaction.gameProgressStatus === 'ended' || isInstantSplash
        ? (
          <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.GameDottedLine}>
            ------------------------------------------------------------------------------------------------------------------------------
          </CustomText>
        )
        : (
          <CustomView style={[styles.GameInprogressContainer, isStuckBuyOut && styles.GameStuckContainer]}>
            {isStuckBuyOut ? <WarningIcom /> : <ClockIcon />}
            <CustomText style={[styles.GameInProgressText, isStuckBuyOut && styles.GameStuckText]}>
              {isStuckBuyOut ? 'Buyout in progress' : 'Game Inprogress'}
            </CustomText>
          </CustomView>
        )}
    </CustomView>
  )
})

// gameProgressStatus -> possible values -> 'ended', 'stuck', 'running'

// subTypeKey -> possible values -> 'zoom', 'ring', 'all_in_fold', 'ofc'
