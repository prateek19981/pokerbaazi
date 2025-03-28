import { getImage } from '@assets'
import { IPrizeListData, IRankListData } from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, IconHeader } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import React, { FunctionComponent, JSX, memo } from 'react'
import { View } from 'react-native'

import { styles } from './ranking-list-row.styles'

const ChipStackContainer = ({ walletAmount, isHighlight }): JSX.Element => {
  const isBB = String(walletAmount).includes('BB')
  const chipStack = String(walletAmount).replace('BB', '')
  return (
    <CustomFastText style={[styles.WalletLabel, isHighlight && styles.HighlightText]}>
      {chipStack}
      {isBB ? <CustomFastText style={[styles.WalletLabel, styles.AmountBB, isHighlight && styles.HighlightText]}>BB</CustomFastText> : null}
    </CustomFastText>
  )
}

const BustedContainer = (): JSX.Element => <CustomFastText style={styles.BustedLabel}>Eliminated</CustomFastText>

const PrizeContainer = ({ userPrize, isHighlight }): JSX.Element => {

  if (userPrize?.isPrizeTicket) {
    return (
      <View style={styles.PrizeLabelContainer}>
        <CustomImage style={styles.MoneyIconStyle} source={getImage('tournament_ticket')} />
        <CustomFastText style={[styles.PrizeLabel, isHighlight && styles.HighlightText]}>Ticket</CustomFastText>
      </View>
    )
  } else {
    return (
      <View style={styles.PrizeLabelContainer}>
        <CustomImage style={styles.MoneyIconStyle} source={images.image_games_tournament_entry} />
        <CustomFastText style={[styles.PrizeLabel, isHighlight && styles.HighlightText]}>{`${convertNumberToCommasKLC(
          +userPrize.amount,
          true,
          false,
          true
        )}`}</CustomFastText>
      </View>
    )
  }
}

const ThirdRowContent = ({ userPrize, isBusted, walletAmount, isHighlight }): JSX.Element => {

  if (userPrize) {
    return <PrizeContainer userPrize={userPrize} isHighlight={isHighlight} />
  } else {
    return isBusted
      ? (
        <BustedContainer />
      )
      : (
        <ChipStackContainer walletAmount={walletAmount} isHighlight={isHighlight} />
      )
  }
}

const ItemSeparator = (): JSX.Element => <View style={styles.ItemSeparator} />

interface RankingListRowProps {
  item: IRankListData
  isHighlight: boolean
  isBounty: boolean
  walletAmount: string | number
  showTableIcon: boolean
  userPrize: IPrizeListData | null | undefined
  isBusted: boolean
  openTableWithUserId: (userId: number) => Promise<void>
}

export const RankingListRow: FunctionComponent<RankingListRowProps> = memo((props) => {
  const { item, isHighlight, isBounty, walletAmount, showTableIcon = false, userPrize, isBusted, openTableWithUserId } = props

  const isFadeOut = !userPrize && isBusted

  return (
    <View style={[styles.SubContainer, isFadeOut && styles.SubContainerDisabled, isHighlight && styles.SubContainerSelf]}>
      <CustomFastText style={[styles.RankLabel, isHighlight && styles.HighlightText]}>{item.rank || '-'}</CustomFastText>
      <View style={styles.UsernameLabelContainer}>
        <CustomFastText numberOfLines={1} style={[styles.UsernameLabel, isHighlight && styles.HighlightText]}>
          {item.userName || '-'}
        </CustomFastText>
        {item.instanceNumber > 1
          ? (
            <View style={styles.ReEntryContainer}>
              <CustomFastText style={styles.ReEntryText}>{item.instanceNumber}</CustomFastText>
            </View>
          )
          : null}
      </View>
      <ThirdRowContent userPrize={userPrize} isBusted={isBusted} walletAmount={walletAmount} isHighlight={isHighlight} />
      {isBounty && <CustomFastText style={styles.BountyLabel}>{item.bountyAmount}</CustomFastText>}
      {isBusted ? <View style={[styles.Badge, !userPrize && styles.BustedBadge]} /> : null}
      {showTableIcon || (!isBusted && !userPrize)
        ? (
          <CustomTouchableOpacity
            disabled={!showTableIcon}
            style={[styles.TableLabel, !showTableIcon ? styles.TableLabelHidden : {}]}
            hitSlop={styles.TableLabelHitSlop}
            onPress={() => {
              openTableWithUserId(item.userId)
            }}
          >
            <CustomImageBackground source={images.image_table_link} style={styles.TableImageStyle}>
              <IconHeader onPress={undefined} icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
            </CustomImageBackground>
          </CustomTouchableOpacity>
        )
        : null}
      {!isHighlight ? <ItemSeparator /> : null}
    </View>
  )
})
