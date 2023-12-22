import * as React from 'react'
import { View, ViewStyle } from 'react-native'

import { CustomLinearGradient, CustomImage, CustomLottieView, CustomReanimatedText, CustomScrollView, CustomText, CustomTouchableOpacity, GradientText } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'

import { styles } from './current-promotion.styles'
import { useMemo } from 'react'
import { CASH_LEADERBOARD_TABS, STAKE_TYPES } from '@constants'
import Animated from 'react-native-reanimated'

export interface CurrentPromotionProps {
  title: string
  subTitle?: string
  icon: string
  prize: string
  prizeTitle?: string
  stakes?: string[]
  lottie?: any
  data?: any
  pressable?: boolean
  containerStyle?: ViewStyle
  animatedStyles?: { label: any; stake: any }
  onPress?: () => void
  onStakeSelection?: (data: any, index: number) => void
  promotionIndex?: number
  gameType?: string
}

const stakeChipsConfig = {
  micro: {
    name: STAKE_TYPES.MICRO,
    label: 'Micro',
    imageSrc: images.image_chip_micro
  },
  low: {
    name: STAKE_TYPES.LOW,
    label: 'Low',
    imageSrc: images.image_chip_low
  },
  mid: {
    name: STAKE_TYPES.MID,
    label: 'Mid',
    imageSrc: images.image_chip_mid
  },
  high: {
    name: STAKE_TYPES.HIGH,
    label: 'High',
    imageSrc: images.image_chip_high
  },
  vip: {
    name: STAKE_TYPES.VIP,
    label: 'VIP',
    imageSrc: images.image_chip_vip
  }
}

const stakesOrder = [stakeChipsConfig.micro.name, stakeChipsConfig.low.name, stakeChipsConfig.mid.name, stakeChipsConfig.high.name, stakeChipsConfig.vip.name]

const StakeChips = ({ data, animatedStyles, onStakeSelection, gameType }) => {

  const stakes = useMemo(() => {
    const leaderboardStakes = { }
    data?.leaderboardGroup?.forEach((group: { stakesGroup: string | number; stake: any, gameType: string}) => {
      if (gameType === CASH_LEADERBOARD_TABS.plo.name && group.gameType === CASH_LEADERBOARD_TABS.plo.name) {
        leaderboardStakes[group.stakesGroup] = group.stake
      } else if (group.gameType !== CASH_LEADERBOARD_TABS.plo.name) {
        leaderboardStakes[group.stakesGroup] = group.stake
      }
    })
    return leaderboardStakes
  }, [data, gameType])

  if (!Object.keys(stakes)?.length) return null

  return (
    <CustomScrollView style={styles.StakeChipsContainer} horizontal showsHorizontalScrollIndicator={false}>
      {
        stakesOrder.map((stakeKey) => {

          const stakeChipConfig = stakeChipsConfig[stakeKey]

          if (!stakeChipConfig || !stakes[stakeKey]) return null

          const isVip = stakeChipConfig.name === 'vip'

          return (
            <CustomTouchableOpacity key={stakeKey} style={styles.StakeChipsItemContainer} onPress={() => onStakeSelection(stakeChipConfig)}>
              <CustomImage source={stakeChipConfig.imageSrc} style={styles.ChipImage} />
              {!isVip ? (
                <CustomReanimatedText style={[styles.StakeLabelPrimary, animatedStyles?.label]}>
                  {stakeChipConfig.label}
                  {'\n'}
                  <CustomText style={styles.StakeLabelSecondary}>Stakes</CustomText>
                </CustomReanimatedText>
              ) : (
                <CustomReanimatedText style={[styles.StakeLabelPrimary, animatedStyles?.label]}>
                  <Animated.View style={[styles.VipStakeLabelsContainer, animatedStyles?.label]}>
                    <GradientText style={styles.VipStakeLabelPrimary}>{stakeChipConfig.label}</GradientText>
                    <CustomImage source={images.image_shining_star} height={12} width={12} style={styles.VipStar} />
                    <GradientText style={styles.VipStakeLabelSecondary}>Stakes</GradientText>
                  </Animated.View>
                </CustomReanimatedText>
              )}

              <CustomReanimatedText style={[styles.StakeBlinds, animatedStyles?.stake, stakes[stakeKey].length > 15 && styles.VipStakeBlinds]}>
                {stakes[stakeKey].replace(',', '\n').replace(' ', '')}
              </CustomReanimatedText>
            </CustomTouchableOpacity>
          )
        })
      }
    </CustomScrollView>
  )
}

export const CurrentPromotion: React.FunctionComponent<CurrentPromotionProps> = (props) => {
  const {
    data,
    title,
    subTitle,
    icon,
    prize,
    prizeTitle = '',
    lottie,
    containerStyle = {},
    animatedStyles,
    onPress,
    onStakeSelection,
    promotionIndex,
    gameType
  } = props

  const onStakePress = (chipData: any) => {
    onStakeSelection(chipData, promotionIndex)
  }

  return (
    <CustomTouchableOpacity onPress={onPress || null} style={[styles.Container, containerStyle]} activeOpacity={onPress ? 0.6 : 1}>
      <CustomLinearGradient colors={[colors.palette.grey546, colors.palette.grey546 + '00']} style={styles.GradientContainer}>
        <View style={styles.InnerContainer}>
          {lottie ? (
            <CustomLottieView style={styles.LottieImage} source={lottie} autoPlay={true} loop={true} />
          ) : (
            <CustomImage source={{ uri: icon }} height={67} width={67} resizeMode={'contain'}/>
          )}

          <View style={styles.InfoBlock}>
            <CustomText style={styles.Heading} numberOfLines={2}>{title}</CustomText>
            {subTitle && (<CustomText style={styles.SubText} numberOfLines={2}>{subTitle}</CustomText>)}
          </View>

          <View style={styles.prizeBlock}>
            <GradientText style={styles.ValueText}>
              {'\u20B9'} {convertNumberToCommasKLC(prize, true, false)}
            </GradientText>
            <View style={styles.CashItemContainer}>
              <CustomImage source={images.image_small_cup_3d_icon} style={styles.SmallCup} resizeMode={'contain'} />
              <CustomText style={styles.SubTextPrize}> {prizeTitle || 'PRIZE'}</CustomText>
            </View>
          </View>
        </View>
         <StakeChips data={data} animatedStyles={animatedStyles} onStakeSelection={onStakePress} gameType={gameType} />
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )
}
