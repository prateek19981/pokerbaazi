import { CustomFastText, CustomImage, CustomImageBackground, CustomPressable, Icon, IconHeader } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import React, { FunctionComponent, JSX, memo } from 'react'
import { View } from 'react-native'

import { styles } from './ranking-list-row.styles'

const ChipStackContainer = ({ isHighlight, walletAmount }): JSX.Element => {
  const isBB = String(walletAmount).includes('BB')
  const chipStack = String(walletAmount).replace('BB', '')
  return (
    <CustomFastText style={[styles.WalletLabel, isHighlight && styles.HighlightText]}>
      {chipStack}
      {isBB ? <CustomFastText style={[styles.WalletLabel, isHighlight && styles.HighlightText, styles.AmountBB]}>BB</CustomFastText> : null}
    </CustomFastText>
  )
}

const BustedContainer = ({ isHighlight }): JSX.Element => <CustomFastText style={[styles.BustedLabel, isHighlight && styles.HighlightText]}>ELIMINATED</CustomFastText>

const PrizeContainer = ({ userPrize, isHighlight }): JSX.Element => {

  if (userPrize?.isPrizeTicket) {
    return (
      <View style={styles.PrizeLabelContainer}>
        <Icon
          name={'my-tickets'}
          size={16}
          color={isHighlight ? colors.palette.yellow85 : colors.palette.white}
          style={styles.MoneyIconStyle}
        />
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

const ThirdRowContent = ({ userPrize, isBusted, isHighlight, walletAmount }): JSX.Element => {

  if (userPrize) {
    return <PrizeContainer userPrize={userPrize} isHighlight={isHighlight} />
  } else {
    return isBusted
      ? (
        <BustedContainer isHighlight={isHighlight} />
      )
      : (
        <ChipStackContainer isHighlight={isHighlight} walletAmount={walletAmount} />
      )
  }
}

interface RankingListRowProps {
  item: any
  isHighlight: boolean
  isBounty: boolean
  walletAmount: string | number
  showTableIcon: boolean
  userPrize: ObjectType | null | undefined
  isBusted: boolean
  onTablePress: (tableId: string, roomId: string) => Promise<void>
}

export const RankingListRow: FunctionComponent<RankingListRowProps> = memo((props) => {
  const { item, isHighlight, isBounty, walletAmount, showTableIcon = false, userPrize, isBusted, onTablePress } = props

  const isFadeOut = !userPrize && isBusted

  return (
    <View style={[styles.SubContainer, isFadeOut && styles.SubContainerDisabled, isHighlight && styles.SubContainerSelf]}>
      <CustomFastText style={[styles.RankLabel, isHighlight && styles.HighlightText]}>{item.rank || '-'}</CustomFastText>
      <CustomFastText
        numberOfLines={1}
        style={[
          styles.UsernameLabel,
          isHighlight && styles.HighlightText,
          !showTableIcon && styles.UsernameLabelMoreFlex,
          userPrize && styles.UsernameLabelLessFlex
        ]}
      >
        {item.userName || '-'}
      </CustomFastText>
      {showTableIcon && item.tableId
        ? (
          <CustomPressable
            useRn={true}
            style={styles.TableLabel}
            hitSlop={styles.TableLabelHitSlop}
            onPress={() => {
              onTablePress(item.tableId, item.roomId)
            }}
          >
            <CustomImageBackground source={images.image_table_link} style={styles.TableImageStyle}>
              <IconHeader onPress={undefined} icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
            </CustomImageBackground>
          </CustomPressable>
        )
        : null}
      <ThirdRowContent userPrize={userPrize} isBusted={isBusted} isHighlight={isHighlight} walletAmount={walletAmount} />
      {isBounty && <CustomFastText style={styles.BountyLabel}>{item.bountyAmount}</CustomFastText>}
      {isBusted ? <View style={[styles.Badge, !userPrize && styles.BustedBadge]} /> : null}
    </View>
  )
})
