import React, { useCallback, useEffect, useRef } from 'react'
import { ImageBackground, View, ScrollView } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { CustomGradient, CustomImage, CustomLottieView, CustomText, GradientText, Icon, IconAvatar, ReanimatedCarousel } from '@components'
import { styles } from './leaderboard-congratulations.style'
import { useStores } from '@models'
import { CONGRATULATIONS_MODAL_CONFIG, STAKES_COLOR_CONFIG } from '@constants'
import { colors } from '@theme'
import GoldRank from '../../assets/lottie/gold-medal.json'

export const LeaderboardCongratulations = ({ data }) => {
  const store = useStores()
  const { avatarImage } = store.AuthStore

  const paginationViewRef = useRef([]).current
  const currentActiveIndexRef = useRef(0)

  const clearWinnings = () => {
    store.UserStore.clearLeaderboardWinnings()
  }

  useEffect(() => {
    const unsubscribe = setTimeout(() => {
      if (data?.length === 1) {
        clearWinnings()
      }
    }, 4000)

    return () => clearTimeout(unsubscribe)
  }, [])

  const onProgressChange = (_, activeItemIndex) => {
    console.log(activeItemIndex)
    activeItemIndex = Math.round(activeItemIndex) % data.length
    if (currentActiveIndexRef.current !== activeItemIndex) {
      paginationViewRef[activeItemIndex].setNativeProps({ style: styles.PaginationActiveDot })
      paginationViewRef[currentActiveIndexRef.current].setNativeProps({ style: styles.PaginationInActiveDot })
      currentActiveIndexRef.current = activeItemIndex
    }
  }

  const renderItem = ({ item, index }) => {
    const { coins, rank, stake, winnings } = item
    const prizePool = convertNumberToCommasKLC(item?.prize_pool)
    const modalContainer = { backgroundColor: CONGRATULATIONS_MODAL_CONFIG[stake].backgroundColor, width: '99%' }
    const WinningContainerStyle = { backgroundColor: CONGRATULATIONS_MODAL_CONFIG[stake].dark }
    const borderGradient = CONGRATULATIONS_MODAL_CONFIG[stake].borderGradient
    const rankContainer = { backgroundColor: CONGRATULATIONS_MODAL_CONFIG[stake].rankBackground }
    const triangleStyle = { borderTopColor: CONGRATULATIONS_MODAL_CONFIG[stake].rankBackground }
    return <CustomGradient colors={borderGradient} style={styles.ModalContainer}>
      <View style={[styles.ModalContainer, modalContainer]}>
    <ImageBackground source={images[CONGRATULATIONS_MODAL_CONFIG[stake].headerImage]} style={styles.AvatarContainer} resizeMode="stretch">
      <CustomImage source={ images['image_sun_rays']} height={160} width={160} />
      <CustomLottieView source={GoldRank} autoPlay loop style={styles.AvatarLottie}/>
      <IconAvatar style={styles.AvatarImage} icon={avatarImage}/>
      <Icon name='header-cross' color={colors.text} style={styles.HeaderCross} size={20} onPress={clearWinnings}/>
    </ImageBackground>

    <View style={styles.PrizeContainer}>
      <View style={[styles.RankContainer, rankContainer]}>
        <CustomText style={styles.CoinsWinningText}>RANK</CustomText>
        <GradientText style={styles.RankText}>#{rank}</GradientText>
        <View style={[styles.DividerTriangle, triangleStyle]}></View>
      </View>
      <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
      <CustomText style={styles.PrizeText}>{'PRIZE '}</CustomText>
      <GradientText style={styles.PrizeMoney}>{'\u20B9'} {prizePool}</GradientText>
    </View>
    <View style={styles.CongratulationContainer}>
      <CustomImage source={images['image_congratulations']} height={18} width={193}/>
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
          <CustomText style={styles.durationText}>{'\u20B9'} {winnings}</CustomText>
        </View>
        <CustomText style={styles.CoinsWinningText}>MY WINNINGS</CustomText>
      </View>
    </View>

    {/* <CustomText style={styles.durationText}>{'\u20B9'}</CustomText> */}
    <View style={styles.FlexDirection}>
      <CustomImage source={images['image_double_quote']} height={24} width={24}/>
      <CustomText style={styles.MotivationText}>{'Your hard work and perseverance has paid off. '}</CustomText>
    </View>
    </View>
    </CustomGradient>
  }

  const Pagination = () => {
    return (
      <View style={styles.PaginationContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            ref={(ref) => { paginationViewRef[index] = ref }}
            style={currentActiveIndexRef.current === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot}
          />
        ))}
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ReanimatedCarousel
          loop={false}
          width={Device.screenWidth}
          autoPlay={false}
          data={data}
          renderItem={renderItem}
          height={450}
          onProgressChange={onProgressChange}
        />
        <Pagination/>
      {/* <Carousel data={[1, 2]} renderItem={renderItem} width={'100%'} itemWidth={Device.screenWidth} renderPagination={renderTinyPagination}/> */}
    </View>
  )
}
