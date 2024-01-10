import React, { useState } from 'react'
import { ActivityIndicator } from 'react-native'

import { CustomImage, CustomPressable, CustomText, CustomView, GradientText } from '@components'
import { defaultCashGameTableConfig, DefaultTextGradientColors } from '@constants'
import { useTheme, fonts, colors } from '@theme'
import { images, convertNumberToCommasKLC } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import { useGameTableOpen } from '../../../screens/poker-tables/poker-table-main/utils/use-game-table-open'

import { makeStyles } from './missions-total-earned-reward-card.styles'

interface MissionsTotalEarnedRewardCardProps {
  onActionPress?: FunctionType
  cardVariant: 'default' | 'home' | 'missions'
}

const styles = makeStyles(colors)

const cardVariantStyles = {
  'default': {
    Container: styles.Container,
    MoneyBagIcon: styles.ImageContainer,
    TotalReward: styles.TotalReward,
    ButtonText: [styles.ButtonText, { fontFamily: fonts.regular }],
    Button: styles.Button,
    PrizeHint: [styles.ButtonText, styles.MissionsPrizeHint]
  },
  'home': {
    Container: [styles.Container, styles.HomeContainer],
    MoneyBagIcon: [styles.ImageContainer, styles.HomeMoneyBag],
    TotalReward: [styles.TotalReward, styles.HomeTotalReward],
    ButtonText: styles.ButtonText,
    Button: [styles.Button, styles.MissionsButton],
    PrizeHint: [styles.ButtonText, styles.MissionsPrizeHint]
  },
  'missions': {
    Container: [styles.Container, styles.MissionsContainer],
    MoneyBagIcon: [styles.ImageContainer, styles.MissionsMoneyBag],
    TotalReward: [styles.TotalReward, styles.MissionsTotalReward],
    ButtonText: styles.ButtonText,
    Button: [styles.Button, styles.MissionsButton],
    PrizeHint: [styles.ButtonText, styles.MissionsPrizeHint]
  }
}
export const MissionsTotalEarnedRewardCard = (props: MissionsTotalEarnedRewardCardProps) => {
  const { onActionPress, cardVariant } = props
  const { colors } = useTheme()
  const { navigateToGameTable } = useGameTableOpen()
  const { coinType, bigBlind, miniGamesTypeId } = defaultCashGameTableConfig
  const [isLoading, setIsLoading] = useState(false)
  const store = useStores()
  const { totalBalance = 0 } = store.CashierStore
  const { ftdBonus } = store.UserStore
  const { isMissionAssignedInLifetime } = store.MissionsStore.activeMissions

  if (!isMissionAssignedInLifetime || ftdBonus.ftdStatus || totalBalance < 10) {
    return <></>
  }

  const navigateToTable = async () => {
    setIsLoading(true)
    await navigateToGameTable(coinType, bigBlind, miniGamesTypeId)
    if (onActionPress) {
      onActionPress()
    }
    setIsLoading(false)
  }
  return (
    <CustomView style={cardVariantStyles[cardVariant].Container}>
      <CustomView style={styles.InnerContainer}>
        <CustomImage style={cardVariantStyles[cardVariant].MoneyBagIcon} source={images['image_missions_money_bag']} resizeMode={'cover'} />
        <CustomView>
          <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={cardVariantStyles[cardVariant].TotalReward}>{`\u20B9${convertNumberToCommasKLC(totalBalance)} `}</GradientText>
          <CustomText style={cardVariantStyles[cardVariant].PrizeHint}>{translate("missions.totalBalance")}</CustomText>
        </CustomView>
      </CustomView>
      {
        isLoading ? (
          <CustomView style={cardVariantStyles[cardVariant].Button}>
            <ActivityIndicator size={'small'} color={colors.palette.white} />
          </CustomView>
        ) : (
          <CustomPressable onPress={navigateToTable} style={cardVariantStyles[cardVariant].Button}>
            <CustomText style={cardVariantStyles[cardVariant].ButtonText}>{translate("missions.playCashGame")}</CustomText>
          </CustomPressable>
        )
      }
    </CustomView>
  )
}
