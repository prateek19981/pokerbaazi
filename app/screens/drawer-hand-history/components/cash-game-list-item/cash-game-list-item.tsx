import React, { useMemo } from 'react'
import { ViewStyle } from 'react-native'
import { CustomImage, CustomText, CustomView, DoubleDeckerCard, Icon } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { colors } from '@theme'
import { MINI_GAME_ID_MAPPING } from '@constants'

import { styles } from './cash-game-list-item.styles'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'
import { HorizontalItemInfo } from '../horizontal-item-info'
import { VerticalItemInfo } from '../vertical-item-info'

interface CashGameItemProps {
  blinds: string
  buyIn: number
  gameName?: string
  gameType?: string
  internalRef?: string
  miniGamesTypeId: number
  onItemPress?: () => void
  rank?: number
  totalRecords: string
  startGameTime: string
  tournamentName?: string
  winLoss: number
  customStyles?: ViewStyle
  mainInfoStyles?: ViewStyle
  buyInLabel?: string
  profitLossLabel?: string
  totalNoOfHands?: number
}

export const CashGameItem = (props: CashGameItemProps) => {
  const {
    blinds,
    buyIn,
    miniGamesTypeId,
    onItemPress,
    startGameTime,
    winLoss,
    customStyles,
    mainInfoStyles,
    buyInLabel,
    profitLossLabel,
    totalNoOfHands,
    gameName
  } = props

  const isAllInFold = gameName === 'all_in_fold'

  const isWinning = +winLoss > 0
  const [smallBlind, bigBlind] = (blinds || '').toString().split('/')
  const stakes = useMemo(() => smallBlind && bigBlind
    ? convertNumberToCommasKLC(smallBlind, true, false, false, false) +
          '/' +
          convertNumberToCommasKLC(bigBlind, true, false, false, false)
    : 'NA', [blinds])

  const isWinningAmountZero = +winLoss === 0

  const TopContainerComponent = () => (
    <CustomView style={styles.TopContainer}>
      <CustomView style={[styles.GameTypeTag, { backgroundColor: MINI_GAME_ID_MAPPING?.[miniGamesTypeId]?.color }]}>
        <CustomText style={styles.GameTypeTagText}>{MINI_GAME_ID_MAPPING?.[miniGamesTypeId]?.name}</CustomText>
      </CustomView>
      {isAllInFold && <CustomView style={styles.AofTagContainer}><CustomImage source={images.image_aof_tag} style={styles.AofTag} resizeMode={'stretch'}/></CustomView>}
    </CustomView>
  )

  const MainInfoComponent = () => (
    <CustomView>
      <CustomView style={styles.MainTopContainer}>
        <CustomView style={styles.FlexContainer}>
          <HorizontalItemInfo image={images.image_coin} information={stakes} label="Blinds" />
          {!!totalNoOfHands && <HorizontalItemInfo image={images.image_hands} information={String(totalNoOfHands)} label="Hands" />}
        </CustomView>
        <CustomText style={styles.Date}>{formatDate(startGameTime, DATE_FORMAT.DD_MMM_H_MM_A)}</CustomText>
      </CustomView>
      <CustomView style={styles.DividerContainer}>
        <CustomView style={styles.DashedDivider} />
      </CustomView>
      <CustomView style={styles.MainBottomContainer}>
        <CustomView style={styles.FlexContainer}>
          <VerticalItemInfo
            image={images.image_cash_new}
            information={`${convertNumberToCommasKLC(buyIn, true)}`}
            subInformation={`(${PokerGameUtils.getFormattedGameBalance(buyIn, +bigBlind, true)})`}
            label={buyInLabel}
            primaryColor={colors.palette.black212}
            secondaryColor={colors.palette.greyDEE}
          />
          <VerticalItemInfo
            icon={
              isWinningAmountZero
                ? (
                  <CustomView style={styles.FlexContainer}>
                    <Icon size={10} name={'profit'} color={colors.palette.gre7A7} />
                    <Icon size={10} name={'loss'} color={colors.palette.gre7A7} />
                  </CustomView>
                )
                : (
                  <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green0F : colors.palette.redA00} />
                )
            }
            information={`${convertNumberToCommasKLC(winLoss, true)}`}
            subInformation={`(${PokerGameUtils.getFormattedGameBalance(winLoss, +bigBlind, true)})`}
            label={profitLossLabel}
            primaryColor={isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redA80}
            secondaryColor={isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green12 : colors.palette.red1606}
          />
        </CustomView>
      </CustomView>
    </CustomView>
  )

  return (
    <DoubleDeckerCard
      topContainerComponent={<TopContainerComponent />}
      mainInfoComponent={<MainInfoComponent />}
      customStyles={customStyles}
      onPress={onItemPress}
      mainInfoStyles={mainInfoStyles}
    />
  )
}
