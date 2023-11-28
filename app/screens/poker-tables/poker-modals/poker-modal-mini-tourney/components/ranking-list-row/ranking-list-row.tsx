import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CustomImageBackground, CustomPressable, CustomText, IconHeader, Icon, CustomImage } from '@components'
import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { colors } from '@theme'

import { RankingListRowProps } from './ranking-list-row.props'
import { styles } from './ranking-list-row.styles'

const ChipStackContainer = (props: any) => {
  const { isHighlight, walletAmount } = props
  const isBB = String(walletAmount).includes('BB')
  const chipStack = String(walletAmount).replace('BB', '')
  return (
    <CustomText style={[styles.WalletLabel, isHighlight && styles.HighlightText]}>
      {chipStack}
      {isBB ? <CustomText style={styles.AmountBB}>BB</CustomText> : null}
    </CustomText>
  )
}

const BustedContainer = (props: any) => {
  const { isHighlight } = props
  return <CustomText style={[styles.BustedLabel, isHighlight && styles.HighlightText]}>ELIMINATED</CustomText>
}

const PrizeContainer = (props: any) => {

  const { userPrize, isHighlight } = props

  if (userPrize?.isPrizeTicket) {
    return (
      <View style={styles.PrizeLabelContainer}>
        <Icon name={'my-tickets'}
          size={16}
          color={isHighlight ? colors.palette.yellow85 : colors.palette.white}
          style={styles.MoneyIconStyle}
        />
        <CustomText style={[styles.PrizeLabel, isHighlight && styles.HighlightText]}>Ticket</CustomText>
      </View>
    )
  } else {
    return (
      <View style={styles.PrizeLabelContainer}>
        <CustomImage style={styles.MoneyIconStyle} source={images.image_games_tournament_entry} />
        <CustomText style={[styles.PrizeLabel, isHighlight && styles.HighlightText]}>{`${convertNumberToCommasKLC(
          +userPrize.amount,
          true,
          false,
          true,
        )}`}</CustomText>
        <CustomText style={[styles.PrizeLabel, isHighlight && styles.HighlightText]}>{`(${fixedToDecimal(userPrize.winPercent, 3, true, false)}%)`}</CustomText>
      </View>
    )
  }
}

const ThirdRowContent = (props: any) => {
  const { userPrize, isBusted, isHighlight, walletAmount } = props

  if (userPrize) {
    return <PrizeContainer userPrize={userPrize} isHighlight={isHighlight} />
  } else {
    return isBusted ? <BustedContainer isHighlight={isHighlight} /> : <ChipStackContainer isHighlight={isHighlight} walletAmount={walletAmount} />
  }
}

export const RankingListRow: FunctionComponent<RankingListRowProps> = memo((props) => {
  const {
    item,
    isHighlight,
    isBounty,
    walletAmount,
    showTableIcon = false,
    userPrize,
    isBusted,
    onTablePress,
  } = props

  const isFadeOut = !userPrize && isBusted

  return (
    <View style={[styles.SubContainer, isFadeOut && styles.SubContainerDisabled]}>
      <CustomText style={[styles.RankLabel, isHighlight && styles.HighlightText]}>{item.rank || '-'}</CustomText>
      <CustomText numberOfLines={1} style={[styles.UsernameLabel, isHighlight && styles.HighlightText, !showTableIcon && styles.UsernameLabelMoreFlex, userPrize && styles.UsernameLabelLessFlex]}>{item.userName || '-'}</CustomText>
      {
        showTableIcon && item.tableId
          ? <CustomPressable
              useRn={true}
              style={styles.TableLabel}
              hitSlop={styles.TableLabelHitSlop}
              onPress={() => { onTablePress(item.tableId) }}
            >
            <CustomImageBackground source={images['image_table_link']} style={styles.TableImageStyle}>
              <IconHeader onPress={null} icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
            </CustomImageBackground>
            </CustomPressable>
          : null
      }
      <ThirdRowContent userPrize={userPrize} isBusted={isBusted} isHighlight={isHighlight} walletAmount={walletAmount} />
      {isBounty && <CustomText style={styles.BountyLabel}>{item.bountyAmount}</CustomText>}
      {!showTableIcon ? <View style={[styles.Badge, !userPrize && styles.BustedBadge]} /> : null}
    </View>
  )
})
