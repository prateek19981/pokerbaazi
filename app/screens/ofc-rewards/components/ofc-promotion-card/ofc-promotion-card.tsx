import React, { useEffect } from 'react'
import { View } from 'react-native'

import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useStores } from '@models'
import { BlurView } from '@react-native-community/blur'
import { fonts, useTheme } from '@theme'
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'

import { getImage } from '@assets'
import { AutoRedeem } from '../auto-redeem-banner'
import { makeStyles } from './ofc-promotion-card.styles'
import { REWARD_STATUS, slabsList } from '../../ofc-promotion-screen'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export interface OfcPromotionScreenProps {
  item: slabsList
  position: number
  redeemCategory: FunctionType
  coinBalance: number
}

export const OfcPromotionCard = (props: OfcPromotionScreenProps) => {
  const { colors } = useTheme()
  const { item, redeemCategory, coinBalance } = props
  const store = useStores()
  const { updateShortOnCoinsModal } = store.OfcRewardsStore
  const styles = makeStyles(colors, item?.status)

  const value = item.hProgressPercentage

  const part1Green = (Math.min(value, 33) / 33) * 100
  const part2Green = (Math.max(Math.min(value - 33, 33), 0) / 33) * 100
  const part3Green = (Math.max(Math.min(value - 66, 34), 0) / 34) * 100
  const part1Grey = 100 - part1Green
  const part2Grey = 100 - part2Green
  const part3Grey = 100 - part3Green

  const showBlurView = item?.status === REWARD_STATUS.UPGRADED
  const animatedGreen1Width = useSharedValue(0, true)
  const animatedGrey1Width = useSharedValue(0, true)

  const animatedGreen2Width = useSharedValue(0, true)
  const animatedGrey2Width = useSharedValue(0, true)

  const animatedGreen3Width = useSharedValue(0, true)
  const animatedGrey3Width = useSharedValue(0, true)

  const animatedGreen1ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withDelay(1000, withTiming(animatedGreen1Width.value, { duration: 1000 })),
    }
  })
  const animatedGrey1ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withTiming(animatedGrey1Width.value, { duration: 0 }),
    }
  })

  const animatedGreen2ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withDelay(1200, withTiming(animatedGreen2Width.value, { duration: 500 })),
    }
  })
  const animatedGrey2ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withTiming(animatedGrey2Width.value, { duration: 10 }),
    }
  })

  const animatedGreen3ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withDelay(1500, withTiming(animatedGreen3Width.value, { duration: 500 })),
    }
  })
  const animatedGrey3ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withTiming(animatedGrey3Width.value, { duration: 0 }),
    }
  })

  const animateProgressBar = () => {
    animatedGreen1Width.value = withTiming(part1Green, { duration: 0 })
    animatedGrey1Width.value = withTiming(part1Grey, { duration: 0 })

    animatedGreen2Width.value = withTiming(part2Green, { duration: 0 })
    animatedGrey2Width.value = withTiming(part2Grey, { duration: 0 })

    animatedGreen3Width.value = withTiming(part3Green, { duration: 0 })
    animatedGrey3Width.value = withTiming(part3Grey, { duration: 0 })
  }

  useEffect(() => {
    animateProgressBar()
  }, [item.hProgressPercentage])
  const HorizontalBar = () => {
    return (
      <View style={styles.HorizontalProgressBarContainer}>
        <View style={[styles.HorizonatalProgressCommon, styles.FirstHorizontal]}>
          <Animated.View
            style={[
              {
                backgroundColor: colors.palette.green0F,
              },
              animatedGreen1ProgressStyle,
              part1Green > 0 ? styles.BottomBorder : {},
            ]}
          />
          <Animated.View
            style={[{ backgroundColor: colors.palette.grayBE }, animatedGrey1ProgressStyle, part1Green === 0 ? styles.BottomBorder : {}]}
          />
          <View style={[styles.GreyBar, part1Green === 0 ? styles.BottomBorder : {}]} />
        </View>

        <View style={[styles.HorizonatalProgressCommon, { backgroundColor: colors.palette.grayBE }]}>
          <Animated.View style={[{ backgroundColor: colors.palette.green0F }, animatedGreen2ProgressStyle]} />
          <Animated.View style={[{ backgroundColor: colors.palette.grayBE }, animatedGrey2ProgressStyle]} />
        </View>

        <View style={[styles.HorizonatalProgressCommon, styles.LastHorizontal, styles.LastBar]}>
          <Animated.View
            style={[{ backgroundColor: colors.palette.green0F }, animatedGreen3ProgressStyle, part3Green === 100 ? styles.LastBar : {}]}
          />
          <Animated.View style={[{ backgroundColor: colors.palette.grayBE }, animatedGrey3ProgressStyle, styles.LastBar]} />
        </View>
        <CustomText style={styles.HorizontalProgressValue}>{item.hProgressPercentage}%</CustomText>
      </View>
    )
  }

  const handleOnPressRedeem = () => {
    if (item?.status === REWARD_STATUS.UNLOCKED) {
      trackEventCleverTap(TRACK_EVENTS.OFCM_REDEEM_CLICKED, store.AuthStore, {
        current_coins: coinBalance,
        cb_value: item?.availableCashback,
        cb_percent: item?.cashbackPercent,
      })

      redeemCategory(item.slabNo)
    } else if (item?.status === REWARD_STATUS.LOCKED) {
      trackEventCleverTap(TRACK_EVENTS.OFCM_LOCKED_CARD_CLICKED, store.AuthStore, {
        slab_value: item?.slabStart,
        current_coins: coinBalance,
      })
      updateShortOnCoinsModal(true)
    }
  }

  const handleOnPressCard = () => {
    if (item?.status === REWARD_STATUS.LOCKED) {
      trackEventCleverTap(TRACK_EVENTS.OFCM_LOCKED_CARD_CLICKED, store.AuthStore, {
        slab_value: item?.slabStart,
        current_coins: coinBalance,
      })
      updateShortOnCoinsModal(true)
    }
    else if (item?.status === REWARD_STATUS.UNLOCKED) {
      trackEventCleverTap(TRACK_EVENTS.OFCM_REDEEM_CLICKED, store.AuthStore, {
        current_coins: coinBalance,
        cb_value: item?.availableCashback,
        cb_percent: item?.cashbackPercent,
      })

      redeemCategory(item.slabNo)
    }
  }

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.SubContainer} onPress={handleOnPressCard}>
        <View style={styles.ContentContainer}>
          {item.status === REWARD_STATUS.UNLOCKED && <AutoRedeem />}
          <View style={styles.ContentSubContainer}>
            <View>
              <CustomText style={styles.EarnOverText}>
                {item?.status === REWARD_STATUS.LOCKED
                  ? 'Earn '
                  : `Redeem Your Cashback`
                   }
                {item?.status === REWARD_STATUS.LOCKED ? (
                  <CustomText style={[styles.EarnOverText, { fontFamily: fonts.bold }]}>{item?.slabStart}</CustomText>
                ) : null}
                {item?.status === REWARD_STATUS.LOCKED ? <CustomText style={styles.EarnOverText}> coins or above</CustomText> : null}
              </CustomText>
              <CustomText style={styles.CashbackText}>
                {item?.status === REWARD_STATUS.LOCKED
                  ? `Win ${item?.cashbackPercent}% cashback in your wallet`
                  : `${item?.cashbackPercent}% Cashback will reflect in your wallet`}
                {}
              </CustomText>
              {!showBlurView && <HorizontalBar />}
            </View>
            <View style={styles.RedeemContainer}>
              <View style={styles.AmountContainer}>
                <CustomImage style={styles.NoteIcon} source={getImage('note')} />
                <CustomText style={styles.AmountText}>
                  {item?.status === REWARD_STATUS.LOCKED
                    ? `${item?.cashbackPercent}%`
                    : item?.status === REWARD_STATUS.UNLOCKED
                      ? `\u20B9${item?.availableCashback}`
                      : '\u20B9100'}{' '}
                </CustomText>
              </View>
              {(item?.status === REWARD_STATUS.UNLOCKED || item?.status === REWARD_STATUS.LOCKED) && (
                <CustomTouchableOpacity testID={item?.status === REWARD_STATUS.UNLOCKED ? 'REDEEM_UNLOCKED' : ''} style={styles.ButtonContainer} onPress={handleOnPressRedeem}>
                  {item?.status === REWARD_STATUS.LOCKED && <CustomImage style={styles.LockIcon} source={getImage('lock')} />}
                  <CustomText style={styles.RedeemText}> {item?.status === REWARD_STATUS.UNLOCKED ? 'REDEEM' : 'Locked'}</CustomText>
                </CustomTouchableOpacity>
              )}
            </View>
          </View>
          {showBlurView && (
            <View style={styles.BlurContainer}>
              <CustomImage style={styles.StarsIcon} source={getImage('stars')} />
              <CustomText style={styles.LevelText}>You’ve levelled up!</CustomText>
              <CustomImage style={styles.StarsIcon} source={getImage('stars')} />
            </View>
          )}
        </View>
        {showBlurView && (
          <View style={styles.BlurBackground}>
            {Device.isIOS ? (
              <BlurView style={styles.BlurView} blurAmount={4} blurType={'light'} />
            ) : (
              <CustomView style={styles.RevertedNormalView} />
            )}
          </View>
        )}
        {showBlurView && (
          <View style={styles.UpgradedView}>
            <CustomImage style={styles.UpgradedIcon} source={getImage('upgraded')} />
          </View>
        )}
      </CustomTouchableOpacity>
    </View>
  )
}
