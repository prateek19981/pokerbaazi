import { getAvatarIcon, getImage, Lotties } from '@assets'

import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { Icon } from '@baazi-games/rn-icomoon'
import { Device } from '@baazi-games/rn-utils-device'

import {
  CustomImage,
  CustomImageBackground,
  CustomLottieView, CustomLottieViewRef,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  IconAvatar
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { DATE_FORMAT, delay, formatDate, Logger, RNShare } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { useIsFocused } from '@react-navigation/native'
import ViewShot, { captureRef } from 'react-native-view-shot'
import { NPSPortal } from '../nps-custom-portal'

import { styles } from './nps-post-champion.styles.ts'
interface INpsStoreType {
  npsPostStaticDetails: any
  currentUserData: ObjectType
}

interface INpsPostChampion {
  scrollY: any
}

export const NpsPostChampion: React.FunctionComponent<INpsPostChampion> = observer((props) => {
  const { scrollY } = props
  const fireLottieRef = useRef<CustomLottieViewRef>(null)
  const viewShotRef = useRef<ViewShot>(null)
  const [isCapturingViewShot, setIsCapturingViewShot] = useState<boolean>(false)
  const store = useStores()
  const { npsPostStaticDetails, currentUserData }: INpsStoreType = store.NPSStore
  const { winnerDetails: stateHero = {}, congratulationsData = {}, fireLikes = [] } = npsPostStaticDetails
  const navigation = useNavigation()
  const winnerFireCount = fireLikes.find((el) => el.userId === stateHero?.userId)?.likes || 0
  const isFocused = useIsFocused()

  const AnimatedCustomTouchableOpacity = Animated.createAnimatedComponent(CustomTouchableOpacity)

  const scaleStyle = useAnimatedStyle(() => ({
    opacity: scrollY.value > 140 ? 0 : 1
  }), [scrollY.value])

  const share = async (message: string, viewShotReference: RefObject<ViewShot>, fileName: string = 'PokerBaazi-Winner'): Promise<void> => {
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

  const onSharePress = useCallback(async () => {
    setIsCapturingViewShot(true)
    const finalMessage = ''
    await delay(200)
    await share(finalMessage, viewShotRef)
    setIsCapturingViewShot(false)
  }, [])

  useEffect(() => {
    setIsCapturingViewShot(false)
  }, [isFocused])

  const handleViewDetail = (): void => {
    const { tournamentDetails } = congratulationsData
    navigation.navigate(tournamentDetails?.isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', {
      tourney: congratulationsData.tournamentDetails
    })
  }

  const showCongratsTicket = currentUserData?.isNpcParticipant && stateHero.state === currentUserData?.location

  if (!Object.keys(stateHero || {}).length) return null

  return (
    <CustomView style={styles.Container}>
      <ViewShot ref={viewShotRef}>
        <CustomView style={[styles.BGImageTopContainer, isCapturingViewShot && styles.BGImageTopContainerMB]}>
          <CustomImageBackground
            source={getImage('image_nps_post_champion_bg')}
            style={styles.StateHeroShareBGContainer}
            resizeMode={'stretch'}
          >
            <CustomView style={styles.LottieContainer}>
              <CustomLottieView
                ref={fireLottieRef}
                style={styles.FireLottie}
                source={Lotties.NPSPostChampion}
                resizeMode={'contain'}
                loop={false}
                autoPlay={true}
              />
            </CustomView>
            <CustomView style={styles.CrownTopContainer}>
              <CustomView style={styles.CrownContainer}>
                <CustomImage source={getImage('nps_user_crown')} style={styles.CrownImage} />
                <IconAvatar
                  icon={getAvatarIcon(stateHero.img)}
                  style={styles.UserIcon}
                  activeAvatar={stateHero.activeAvatar}
                  avatarExternalImage={stateHero.avatarExternalImage}
                />
                <CustomView style={styles.UserRankContainer}>
                  <CustomText style={styles.UserRank}>{stateHero.rank || 1}</CustomText>
                </CustomView>
              </CustomView>
              <CustomText style={styles.UserName}>{stateHero.username}</CustomText>
              <CustomText style={styles.UserLocation}>{stateHero.state}</CustomText>
            </CustomView>
            <CustomView style={styles.UserMedalsContainer}>
              <CustomImageBackground source={getImage('nps_user_medal_bg')} style={styles.UserMedalsBGContainer} resizeMode={'contain'}>
                <CustomView style={styles.AvatarMedalsInnerContainer}>
                  <CustomView style={styles.AvatarMedal}>
                    <CustomImage source={getImage('image_nps_medal_gold')} style={styles.AvatarMedalImage} />
                    <CustomText style={styles.AvatarMedalValue}>{stateHero.medals.gold}</CustomText>
                  </CustomView>
                  <CustomView style={[styles.AvatarMedal, styles.AvatarMiddle]}>
                    <CustomImage source={getImage('image_nps_medal_silver')} style={styles.AvatarMedalImage} />
                    <CustomText style={styles.AvatarMedalValue}>{stateHero.medals.silver}</CustomText>
                  </CustomView>
                  <CustomView style={styles.AvatarMedal}>
                    <CustomImage source={getImage('image_nps_medal_bronze')} style={styles.AvatarMedalImage} />
                    <CustomText style={styles.AvatarMedalValue}>{stateHero.medals.bronze}</CustomText>
                  </CustomView>
                </CustomView>
              </CustomImageBackground>
            </CustomView>
          </CustomImageBackground>

          <CustomView style={styles.WrapContainer}>
            <CustomView style={styles.TicketTopContainer}>
              <CustomView style={styles.UserScoreContainer}>
                <CustomImage source={getImage('nps_user_score')} style={styles.UserScoreImage} resizeMode={'contain'} />
                <CustomView style={styles.UserScoreInnerContainer}>
                  <CustomText style={styles.ScoreValue}>{stateHero.points}</CustomText>
                  <CustomText style={styles.ScoreHeader}>Points</CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={styles.UserMoneyContainer}>
                <CustomImage source={getImage('nps_user_money')} style={styles.UserMoneyImage} resizeMode={'contain'} />
                <CustomView style={styles.UserMoneyInnerContainer}>
                  <CustomText style={styles.ScoreValue}>₹{convertNumberToCommasKLC(stateHero.prize)}</CustomText>
                  <CustomText style={styles.ScoreHeader}>Winnings</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>

            <CustomView style={styles.LikesRow}>
              <CustomImage source={getImage('image_nps_line_star')} style={styles.LineStarStyle} />
              <CustomImage source={getImage('image_nps_fire_icon')} style={styles.FireIconStyle} />
              <CustomText style={styles.LikedValue}>{convertNumberToCommasKLC(+winnerFireCount)}</CustomText>
              <CustomText style={styles.LikedText}>Hyped</CustomText>
              <CustomImage source={getImage('image_nps_line_star')} style={styles.LineStarEndStyle} />
            </CustomView>
          </CustomView>
        </CustomView>
      </ViewShot>
      {showCongratsTicket && (
        <CustomImageBackground source={getImage('image_nps_ticket_bg')} style={styles.TicketBGContainer} resizeMode={'stretch'}>
          <CustomImage source={getImage('image_nps_post_three_medals')} style={styles.ThreeMedalImage} />
          <CustomText style={styles.CongoText}>CONGRATULATIONS</CustomText>
          <CustomText style={styles.CongoSubText}>{congratulationsData?.description}</CustomText>

          <CustomView style={styles.TicketButtonBg}>
            <CustomText style={styles.WinnerText}>{congratulationsData?.topic}</CustomText>
            <CustomView style={styles.WinnerRow}>
              <CustomImage source={getImage('image_nps_champion')} style={styles.PrizeImage} />
              <CustomText style={styles.WinAmountText}>₹{convertNumberToCommasKLC(congratulationsData.prize)}</CustomText>
              <CustomImage source={getImage('nps_start_clock')} style={styles.PrizeImage} />
              <CustomText
                style={styles.StartInText}
              >{`${formatDate(congratulationsData?.startDate, DATE_FORMAT.Do_MMM)} ${formatDate(congratulationsData?.startDate, DATE_FORMAT.HH_mm)}`}</CustomText>
            </CustomView>
          </CustomView>

          <CustomTouchableOpacity style={styles.TicketButtonBg} onPress={handleViewDetail}>
            <CustomText style={styles.ViewDetailText}>View Details</CustomText>
          </CustomTouchableOpacity>
        </CustomImageBackground>
      )}
      {!isCapturingViewShot && (
        <NPSPortal name="nps-post-champion">
          <AnimatedCustomTouchableOpacity onPress={onSharePress} style={[styles.ShareIconContainer, scaleStyle]}>
            <Icon name={'line-share'} size={24} color={colors.palette.white} />
          </AnimatedCustomTouchableOpacity>
        </NPSPortal>
      )}
    </CustomView>
  )
})
