import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { RefObject, useCallback, useEffect, useRef, useState } from 'react'
import ViewShot, { captureRef } from 'react-native-view-shot'

import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { Icon } from '@baazi-games/rn-icomoon'
import { Device } from '@baazi-games/rn-utils-device'
import { useStores } from '@models'

import { FireLikesButton } from '../fire-likes-button'
import {
  CustomImage,
  CustomImageBackground,
  CustomLottieView,
  CustomLottieViewRef,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  IconAvatar
} from '@components'
import { getAvatarIcon, getImage, Lotties } from '@assets'
import { colors } from '@theme'
import { delay, Logger, RNShare } from '@utils'

import { styles } from './nps-state-heroes.styles'

interface NPSStateHeroesProps {
  npsLeaderboardId: number
  data: any
}

export const NPSStateHeroes: React.FunctionComponent<NPSStateHeroesProps> = observer((props: NPSStateHeroesProps) => {
  const { data: stateHero } = props

  const isFocused = useIsFocused()
  const store = useStores()
  const viewShotRef = useRef<ViewShot>(null)
  const fireLottieRef = useRef<CustomLottieViewRef>(null)
  const [isCapturingViewShot, setIsCapturingViewShot] = useState<boolean>(false)
  const [playLottie, setPlayLottie] = useState<boolean>(false)
  const { isSelfUserFireLikesChanged } = store.NPSStore

  useEffect(() => {
    if (isFocused) {
      store.NPSStore.getNpsUserFireLikes()
    }
  }, [isFocused])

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

  const onFireButtonPress = (): void => {
    if (fireLottieRef.current) {
      fireLottieRef.current.play()
    }
  }

  useEffect(() => {
    if (playLottie) return
    if (isSelfUserFireLikesChanged) {
      if (fireLottieRef.current) {
        fireLottieRef.current.reset() // Reset animation before playing
        fireLottieRef.current.play()
        setPlayLottie(true)
      }
    }
  }, [isSelfUserFireLikesChanged, playLottie])

  const onAnimationLoaded = useCallback(() => {
    if (playLottie) return
    if (isSelfUserFireLikesChanged && fireLottieRef.current) {
      fireLottieRef.current.play()
      setPlayLottie(true)
    }
  }, [isSelfUserFireLikesChanged, playLottie])

  const onAnimationFinish = (): void => {
    setPlayLottie(false)
    store.NPSStore.updateSelfUserFireLikes()
  }

  if (!Object.keys(stateHero || {}).length) return null

  return (
    <CustomView style={styles.Container}>
      <CustomImageBackground source={getImage('nps_state_hero_bg')} style={styles.StateHeroBGContainer} resizeMode={'stretch'}>
        <CustomView style={styles.HeaderContainer}>
          <CustomImage
            source={getImage(stateHero.isStateTopPlayer ? 'nps_you_state_hero_header_bg' : 'nps_yours_state_hero_header_bg')}
            style={styles.Header}
            resizeMode={'stretch'}
          />
        </CustomView>
        <ViewShot ref={viewShotRef}>
          <CustomImageBackground
            source={getImage('nps_state_hero_sharing_bg')}
            style={styles.StateHeroShareBGContainer}
            resizeMode={'stretch'}
          >
            {!isCapturingViewShot && (
              <CustomTouchableOpacity onPress={onSharePress} style={styles.ShareIconContainer}>
                <Icon name={'line-share'} size={24} color={colors.palette.white} />
              </CustomTouchableOpacity>
            )}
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
                  <CustomText style={styles.UserRank}>{stateHero.rank}</CustomText>
                </CustomView>
              </CustomView>
              <CustomText style={styles.UserName}>{stateHero.username}</CustomText>
              <CustomText style={styles.UserLocation}>{stateHero.location}</CustomText>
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
            <CustomView style={[styles.TicketTopContainer, Number(stateHero.rank) <= 12 && styles.TicketTopContainerBottomWidth]}>
              <CustomImage source={getImage('nps_top_12_players_bg')} style={styles.TopPlayersBG} />
              <CustomView style={styles.UserDetailsContainer}>
                <CustomView style={styles.UserScoreContainer}>
                  <CustomImage source={getImage('nps_user_score')} style={styles.UserScoreImage} />
                  <CustomView style={styles.UserScoreInnerContainer}>
                    <CustomText style={styles.ScoreValue}>{stateHero.points}</CustomText>
                    <CustomText style={styles.ScoreHeader}>Points</CustomText>
                  </CustomView>
                </CustomView>
                <CustomView style={styles.UserMoneyContainer}>
                  <CustomImage source={getImage('nps_user_money')} style={styles.UserMoneyImage} />
                  <CustomView style={styles.UserMoneyInnerContainer}>
                    <CustomText style={styles.ScoreValue}>
                      ₹{convertNumberToCommasKLC(stateHero.totalAmountWon)}
                    </CustomText>
                    <CustomText style={styles.ScoreHeader}>Winnings</CustomText>
                  </CustomView>
                </CustomView>
              </CustomView>
              {Number(stateHero.rank) <= 12 && (
                <CustomView style={styles.TicketImageContainer}>
                  <CustomImage source={getImage('nps_state_hero_ticket')} style={styles.TicketImage} />
                </CustomView>
              )}
            </CustomView>
            <CustomLottieView
              ref={fireLottieRef}
              style={styles.FireLottie}
              source={Lotties.FireHero}
              resizeMode={'contain'}
              loop={false}
              autoPlay={false}
              onAnimationFinish={onAnimationFinish}
              onAnimationLoaded={onAnimationLoaded}
            />
          </CustomImageBackground>
        </ViewShot>
        <CustomView style={styles.AnimationMessageContainer}>
          <CustomText style={styles.AnimationMessage} numberOfLines={2}>
            The most-liked player will win a flagship tournament ticket
          </CustomText>
          <FireLikesButton userId={stateHero.userId} containerStyle={styles.AnimationImageContainer} onPress={onFireButtonPress}/>
        </CustomView>
      </CustomImageBackground>
    </CustomView>
  )})
