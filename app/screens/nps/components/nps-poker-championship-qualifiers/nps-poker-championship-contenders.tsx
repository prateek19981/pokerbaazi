import { useIsFocused } from '@react-navigation/native'
import React, { RefObject, useEffect, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import ViewShot, { captureRef } from 'react-native-view-shot'

import { getAvatarIcon, getImage, Lotties } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@theme'
import {
  Device,
  Logger
} from '@utils'
import { FireLikesButton } from '../fire-likes-button'
import {
  CustomText,
  CustomImage,
  CustomView,
  ReanimatedCarousel,
  CustomImageBackground,
  CustomTouchableOpacity,
  IconAvatar,
  CustomLottieView,
  CustomLottieViewRef
} from '@components'
import { delay, RNShare } from '@utils'

import { styles } from './nps-poker-championship-contenders.styles.ts'

interface NpsPokerChampionshipContendersProps {
  sectionTitle?: string
  npsContendersList: any
}

interface PaginationProps {
  section: any
  activeIndex: number
}

const Pagination = (props: PaginationProps): React.ReactElement => {
  const { section, activeIndex } = props
  const totalPages = section.length

  const getVisibleIndices = (): number[] => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i)
    if (activeIndex < 2) return [0, 1, 2, 3, 4]
    if (activeIndex >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 5 + i)
    return Array.from({ length: 5 }, (_, i) => activeIndex - 2 + i)
  }

  const getDotStyle = (index: number): StyleProp<ViewStyle> => {
    const distance = Math.abs(activeIndex - index)
    if (distance === 0) return styles.ActiveDot
    if (distance === 1) return styles.NeighbourDot
    return styles.FarDot
  }

  const visibleIndices = getVisibleIndices()

  return (
    <CustomView style={styles.PaginationContainer}>
      {visibleIndices.map((index) => (
        <CustomView key={index} style={getDotStyle(index)}>
          {activeIndex === index && <CustomText style={styles.ActiveText}>{`${index + 1}/${totalPages}`}</CustomText>}
        </CustomView>
      ))}
    </CustomView>
  )
}

export const NpsPokerChampionshipContenders: React.FunctionComponent<NpsPokerChampionshipContendersProps> = React.memo((props) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const viewShotRefs = useRef<{ [key: number]: ViewShot | null }>({})
  const fireLottieRefs = useRef<{ [key: number]: CustomLottieViewRef | null }>({})
  const [isCapturingShot, setIsCapturingShot] = useState<boolean>(false)
  const isFocused = useIsFocused()

  const { sectionTitle = '', npsContendersList: npsContenders = [] } = props

  const isPagination =  npsContenders.length > 1
  const isAutoPlay =  npsContenders.length > 1

  const onProgressChange = (_: unknown, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % npsContenders.length
    setActiveIndex(activeItemIndex)
  }

  const share = async (message: string, viewShotReference: RefObject<ViewShot>, fileName: string = 'PokerBaazi-NPS-Qualifiers'): Promise<void> => {
    try {
      const uri = await captureRef(viewShotReference, {
        format: 'png',
        quality: 0.8,
        fileName
      })
      if (uri || message) {
        const shareData = {
          url: uri,
          message: Device.isIOS && uri ? undefined : message,
          title: '',
          subject: fileName,
          type: uri ? 'image/jpeg' : undefined
        }
        await RNShare.open(shareData)
      }
    } catch (e) {
      Logger.log('[nps] error in sharing', JSON.stringify(e))
    }
  }

  const onSharePress = async () => {
    setIsCapturingShot(true)

    await delay(200)

    const finalMessage = ''
    const currentRef = viewShotRefs.current[activeIndex]  // Use active item's ref
    if (currentRef) {
      await share(finalMessage, { current: currentRef })
    }

    setIsCapturingShot(false)
  }

  const onFireButtonPress = (index: number): void => {
    fireLottieRefs.current[index]?.play()
  }

  useEffect(() => {
    setIsCapturingShot(false)
  }, [isFocused])

  if (!npsContenders?.length) return null

  const renderItem = ({ item, index }): React.ReactElement => (
    <ViewShot ref={(ref) => (viewShotRefs.current[index] = ref)}>
      <CustomView style={[styles.CarouselCardContainer, isCapturingShot && { backgroundColor: colors.palette.transparent }]}>
        <CustomView style={[styles.SectionBanner, { width: Device.screenWidth * 0.85 }, isCapturingShot ? styles.SectionBannerH1 : styles.SectionBannerH2]}>
          <CustomImageBackground source={getImage('nps_contenders_bg')} style={styles.StateHeroShareBGContainer} resizeMode={'stretch'}>
            <CustomView style={styles.CrownTopContainer}>
              <CustomView style={styles.CrownContainer}>
                <CustomImage source={getImage('nps_players_ranking_crown')} style={styles.CrownImage} />
                <IconAvatar
                  icon={getAvatarIcon(item.img)}
                  style={styles.UserIcon}
                  activeAvatar={item.activeAvatar}
                  avatarExternalImage={item.avatarExternalImage}
                />
              </CustomView>
              <CustomView>
                <CustomView>
                  <CustomText style={styles.UserName}>{item.username}</CustomText>
                  <CustomText style={styles.UserLocation}>{item.location}</CustomText>
                </CustomView>
                <CustomView style={styles.UserMedalsContainer}>
                  <CustomView style={styles.AvatarMedalsInnerContainer}>
                    <CustomView style={styles.AvatarMedal}>
                      <CustomImage source={getImage('image_nps_medal_gold')} style={styles.AvatarMedalImage} />
                      <CustomText style={styles.AvatarMedalValue}>{item.medals.gold}</CustomText>
                    </CustomView>
                    <CustomView style={[styles.AvatarMedal, styles.AvatarMiddle]}>
                      <CustomImage source={getImage('image_nps_medal_silver')} style={styles.AvatarMedalImage} />
                      <CustomText style={styles.AvatarMedalValue}>{item.medals.silver}</CustomText>
                    </CustomView>
                    <CustomView style={styles.AvatarMedal}>
                      <CustomImage source={getImage('image_nps_medal_bronze')} style={styles.AvatarMedalImage} />
                      <CustomText style={styles.AvatarMedalValue}>{item.medals.bronze}</CustomText>
                    </CustomView>
                  </CustomView>
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomView style={styles.UserDetailsContainer}>
              <CustomView style={styles.UserScoreContainer}>
                <CustomImage source={getImage('nps_user_score')} style={styles.UserScoreImage} />
                <CustomView style={styles.UserScoreInnerContainer}>
                  <CustomText style={styles.ScoreValue}>{item.points}</CustomText>
                  <CustomText style={styles.ScoreHeader}>Points</CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={styles.UserMoneyContainer}>
                <CustomImage source={getImage('nps_user_money')} style={styles.UserMoneyImage} />
                <CustomView style={styles.UserMoneyInnerContainer}>
                  <CustomText style={styles.ScoreValue}>₹{convertNumberToCommasKLC(item.totalAmountWon, true)}</CustomText>
                  <CustomText style={styles.ScoreHeader}>Winnings</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomView style={styles.UserRankBGTopContainer}>
              <CustomImageBackground source={getImage('nps_contenders_rank_bg')} style={styles.UserRankBGContainer} resizeMode={'contain'}>
                <CustomText style={styles.UserRank}>{item.rank}</CustomText>
              </CustomImageBackground>
            </CustomView>
            <CustomLottieView
              ref={(el) => (fireLottieRefs.current[index] = el)}
              style={styles.FireLottie}
              source={Lotties.FireContenders}
              loop={false}
              autoPlay={false}
            />
          </CustomImageBackground>
          {!isCapturingShot &&
            <CustomView style={styles.ShareFireContainer}>
              <CustomTouchableOpacity onPress={onSharePress} style={styles.ShareTextIconContainer}>
                <Icon name={'line-share'} size={24} color={colors.palette.white} />
                <CustomText style={styles.ShareText}>Share</CustomText>
              </CustomTouchableOpacity>
              <CustomView style={styles.ShareTextFireLikeSeparator} />
              <CustomView style={styles.AnimationImageContainer}>
                <FireLikesButton userId={item.userId} onPress={() => onFireButtonPress(index)} />
              </CustomView>
            </CustomView>
          }
        </CustomView>
      </CustomView>
    </ViewShot>
  )

  const carousalConfig = {
    parallaxScrollingOffset: Device.screenWidth * 0.2,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 0.8
  }

  return (
    <CustomView style={styles.CarouselContainer}>
      {sectionTitle
        ? <CustomView style={styles.Header}>
          <CustomText style={styles.HeaderText}>{sectionTitle}</CustomText>
        </CustomView>
        : null}
      <ReanimatedCarousel
        modeConfig={carousalConfig}
        mode={'parallax'}
        enabled={isAutoPlay}
        loop={isAutoPlay}
        width={Device.screenWidth}
        height={246}
        autoPlay={isAutoPlay && isFocused}
        autoPlayInterval={4000}
        data={npsContenders}
        renderItem={renderItem}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
      />
      {isPagination ? <Pagination section={npsContenders} activeIndex={activeIndex}/> : null}
    </CustomView>
  )
})
