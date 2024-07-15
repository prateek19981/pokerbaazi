import React, { useEffect, useRef, useState } from 'react'
import { ImageBackground, View } from 'react-native'

import { CustomLinearGradient, CustomImage, CustomLottieView, CustomText, GradientText, Icon, IconAvatar, ReanimatedCarousel } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { CONGRATULATIONS_MODAL_CONFIG } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'

import { styles } from './leaderboard-congratulations.style'
import { Lotties } from '@assets'

export const LeaderboardCongratulations = ({ data }) => {
  const store = useStores()
  const { avatarImage, activeAvatar, avatarExternalImage } = store.AuthStore

  const paginationViewRef = useRef([]).current
  const carouselRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const onProgressChange = (_, activeItemIndex) => {
    activeItemIndex = Math.round(activeItemIndex) % data.length
    setActiveIndex(activeItemIndex)
  }

  const clearWinnings = (index) => {
    carouselRef.current?.prev()
    store.UserStore.clearLeaderboardWinnings(index)
  }

  useEffect(() => {
    const unsubscribe = setTimeout(() => {
      if (data?.length === 1) {
        clearWinnings(0)
      }
    }, 10000)

    return () => clearTimeout(unsubscribe)
  }, [])

  const renderItem = ({ item, index }) => {
    const { coins, rank, stake, winnings } = item
    const prizePool = convertNumberToCommasKLC(item?.prize_pool)
    const modalContainer = { backgroundColor: CONGRATULATIONS_MODAL_CONFIG[stake].backgroundColor, width: '99%' }
    const WinningContainerStyle = { backgroundColor: CONGRATULATIONS_MODAL_CONFIG[stake].dark }
    const borderGradient = CONGRATULATIONS_MODAL_CONFIG[stake].borderGradient
    const rankContainer = { backgroundColor: CONGRATULATIONS_MODAL_CONFIG[stake].rankBackground }
    const triangleStyle = { borderTopColor: CONGRATULATIONS_MODAL_CONFIG[stake].rankBackground }
    const isVip = stake === 'vip'
    return (
      <CustomLinearGradient colors={borderGradient} style={styles.ModalContainer}>
        <View style={[styles.ModalContainer, modalContainer]}>
          <ImageBackground
            source={images[CONGRATULATIONS_MODAL_CONFIG[stake].headerImage]}
            style={styles.AvatarContainer}
            contentFit={'fill'}
          >
            <CustomImage source={images['image_sun_rays']} height={160} width={160} />
            <CustomLottieView source={Lotties.LeaderboardGoldMedal} autoPlay loop style={styles.AvatarLottie} />
            <IconAvatar style={styles.AvatarImage} icon={avatarImage} activeAvatar ={activeAvatar } avatarExternalImage= { avatarExternalImage} />

            <Icon name="header-cross" color={colors.text} style={styles.HeaderCross} size={20} onPress={() => clearWinnings(index)} />
          </ImageBackground>

          {
            isVip ? (
              <CustomImage source={images.image_vip_congrats_backdrop}
                height={'100%'}
                width={'100%'}
                contentFit={'fill'}
                style={styles.VipBackdrop}
              />
            ) : null
          }
          <View style={styles.PrizeContainer}>
            <View style={[styles.RankContainer, rankContainer]}>
              <CustomText style={styles.CoinsWinningText}>RANK</CustomText>
              <GradientText style={styles.RankText}>#{rank}</GradientText>
              <View style={[styles.DividerTriangle, triangleStyle]}></View>
            </View>
            <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
            <CustomText style={styles.PrizeText}>{'PRIZE '}</CustomText>
            <GradientText style={styles.PrizeMoney}>
              {'\u20B9'} {prizePool}
            </GradientText>
          </View>
          <View style={styles.CongratulationContainer}>
            <CustomImage source={images['image_congratulations']} height={18} width={193} />
          </View>

          <View style={[styles.WalletContainer, WinningContainerStyle]}>
            <View style={styles.WalletChildContainer}>
              <View style={styles.durationInfo}>
                <CustomImage source={images['image_coin_stack_icon']} height={16} width={16} />
                <CustomText style={styles.durationText}>{coins}</CustomText>
              </View>
              <CustomText style={styles.CoinsWinningText}>COINS</CustomText>
            </View>

            <View style={styles.WalletChildContainer}>
              <View style={styles.WinningAmountContainer}>
                <CustomImage source={images['image_cash']} height={16} width={16} />
                <CustomText style={styles.durationText}>
                  {'\u20B9'} {winnings}
                </CustomText>
              </View>
              <CustomText style={styles.CoinsWinningText}>MY WINNINGS</CustomText>
            </View>
          </View>

          {/* <CustomText style={styles.durationText}>{'\u20B9'}</CustomText> */}
          <View style={styles.FlexDirection}>
            <CustomImage source={images['image_double_quote']} height={24} width={24} />
            <CustomText style={styles.MotivationText}>{'Your hard work and perseverance has paid off. '}</CustomText>
          </View>
        </View>
      </CustomLinearGradient>
    )
  }

  const Pagination = () => {
    return (
      <View style={styles.PaginationContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            ref={(ref) => {
              paginationViewRef[index] = ref
            }}
            style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot}
          />
        ))}
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ReanimatedCarousel
        ref={carouselRef}
        loop={false}
        width={Device.screenWidth}
        autoPlay={false}
        data={data}
        renderItem={renderItem}
        height={450}
        onProgressChange={onProgressChange}
      />
      <Pagination />
    </View>
  )
}
