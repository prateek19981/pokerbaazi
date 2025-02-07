import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { useStores } from '@models'
import { UserCareerStatsData } from '@services'
import { darkColors as defaultDarkColors, useTheme } from '@theme'
import { translate } from '@translate'

import { delay, generateBranchObjectLink, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import ViewShot from 'react-native-view-shot'
import { PokerModalWinnerPopupUtils } from '../../screens/poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.utils'
import { AppLogo } from '../app-logo'
import { CustomLinearGradient } from '../custom-linear-gradient'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomImageSource,
  CustomText,
  CustomTouchableOpacity,
  CustomView
} from '../custom-native-components'
import { SkillCardNPSView } from '../skill-card-nps-view'

import { AVATAR_GRADIENT_COLORS, AVATAR_MEDALS_GRADIENT_COLORS, makeStyles } from './nps-skill-card.styles.ts'

interface ISkillCardAvatarProps {
  isForceDark: boolean
  avatarId: number
  isLoading: boolean
  isNPS?: boolean
  data?: UserCareerStatsData
}

const SkillCardAvatar: FC<ISkillCardAvatarProps> = (props) => {
  const { isForceDark, avatarId, isLoading, isNPS = false, data } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(isNPS, styleColors, isDark)

  return (
    <View style={styles.AvatarRingContainer}>
      <CustomLinearGradient
        style={styles.AvatarRing}
        colors={AVATAR_GRADIENT_COLORS}
        locations={[0.2, 0.6, 0.8]}
        useAngle={true}
        angle={135}
      >
        {isLoading
          ? (
            <ActivityIndicator size={'small'} color={colors.palette.blue04} />
          )
          : (
            <CustomImage source={getAvatarImage(getAvatarIcon(avatarId))} style={styles.UserAvatar} />
          )}
      </CustomLinearGradient>
      <CustomLinearGradient
        style={styles.AvatarMedalsContainer}
        colors={AVATAR_MEDALS_GRADIENT_COLORS}
        locations={[0.2, 0.6, 0.8]}
        useAngle={true}
        angle={135}
      >
        <CustomView style={styles.AvatarMedalsInnerContainer}>
          <CustomView style={styles.AvatarMedal}>
            <CustomImage source={getImage('image_nps_medal_gold')} style={styles.AvatarMedalImage} />
            <CustomText style={styles.AvatarMedalValue}>{data?.goldMedals}</CustomText>
          </CustomView>
          <CustomView style={styles.AvatarMedal}>
            <CustomImage source={getImage('image_nps_medal_silver')} style={styles.AvatarMedalImage} />
            <CustomText style={styles.AvatarMedalValue}>{data?.silverMedals}</CustomText>
          </CustomView>
          <CustomView style={styles.AvatarMedal}>
            <CustomImage source={getImage('image_nps_medal_bronze')} style={styles.AvatarMedalImage} />
            <CustomText style={styles.AvatarMedalValue}>{data?.bronzeMedals}</CustomText>
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
    </View>
  )
}

interface IStatsHeaderProps {
  username: string
  selfUsername: string
  isSelf: boolean
  location: string
  selfLocation: string
  isDark: boolean
  isNPS: boolean
  styles: {
    VersusImage: ImageStyle
    UserNameContainer: ViewStyle
    UserNameText: TextStyle
    UserNameTextSelf: TextStyle
    UserNameTextSelfCenter: TextStyle
    UserNameInnerContainer: ViewStyle
    UserNameSVGLeftArrow: ImageStyle
    UserNameInnerContainerExtended: ViewStyle
    UserNameSVGRightArrow: ImageStyle
    LocationText: TextStyle
    LocationTextSelf: TextStyle
    LocationTextSelfCenter: TextStyle
  }
}

const StatsHeader: FC<IStatsHeaderProps> = ({ username, selfUsername, isSelf, styles, location, selfLocation, isDark }) => {
  const store = useStores()

  const locationFormatted = store.AppStaticConfigStore.statesConfig[location?.toLowerCase()] || location
  const selfLocationFormatted = store.AppStaticConfigStore.statesConfig[selfLocation?.toLowerCase()] || selfLocation

  return (
    <View style={styles.UserNameContainer}>
      {isSelf
        ? null
        : (
          <>
            <View style={styles.UserNameInnerContainer}>
              <CustomFastText style={styles.UserNameText} numberOfLines={1} ellipsizeMode={'tail'}>
                {username}
              </CustomFastText>
              <CustomFastText style={styles.LocationText} numberOfLines={1} ellipsizeMode={'tail'}>
                {locationFormatted}
              </CustomFastText>
            </View>
            <CustomImage
              source={getImage(isDark ? 'skill_card_versus_icon_dark' : 'skill_card_versus_icon_light')}
              style={styles.VersusImage}
            />
          </>
        )}
      <View style={isSelf ? styles.UserNameInnerContainerExtended : styles.UserNameInnerContainer}>
        <CustomView>
          <CustomFastText style={isSelf ? styles.UserNameTextSelfCenter : styles.UserNameTextSelf} numberOfLines={1} ellipsizeMode={'tail'}>
            {selfUsername}
          </CustomFastText>
          <CustomFastText style={isSelf ? styles.LocationTextSelfCenter : styles.LocationTextSelf} numberOfLines={1} ellipsizeMode={'tail'}>
            {selfLocationFormatted}
          </CustomFastText>
        </CustomView>
      </View>
    </View>
  )
}

const getHeaderBG = (isSelf: boolean): CustomImageSource => {
  if (isSelf) {
    return getImage('image_nps_skill_card_header_self_bg_dark')
  } else {
    return getImage('image_nps_skill_card_header_bg_dark')
  }
}

interface ISkillCardHeaderProps {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isSelf: boolean
  isForceDark: boolean
  isLoading: boolean
  isNPS?: boolean
}

const SkillCardHeader: FC<ISkillCardHeaderProps> = (props) => {
  const { isSelf, careerData, selfCareerData, isForceDark, isLoading, isNPS = false } = props

  const store = useStores()
  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(isNPS, styleColors, isDark)

  return (
    <CustomImageBackground
      source={getHeaderBG(isSelf)}
      resizeMode={'stretch'}
      style={[styles.VersusAvatarContainer, isSelf ? styles.VersusAvatarContainerSelf : {}]}
    >
      {isSelf
        ? null
        : (
          <>
            <View style={styles.VersusDataHeaderColumn}>
              <SkillCardAvatar
                isForceDark={isForceDark}
                avatarId={Number(careerData.image)}
                isLoading={isLoading}
                data={careerData}
              />
            </View>
            <View style={styles.HeaderLabelContainer}>
              <View style={styles.HeaderDivider} />
            </View>
          </>
        )}
      <View style={styles.VersusDataHeaderColumn}>
        <SkillCardAvatar
          isForceDark={isForceDark}
          avatarId={Number(store.AuthStore.avatarId)}
          isLoading={isLoading}
          isNPS={isNPS}
          data={selfCareerData}
        />
      </View>
    </CustomImageBackground>
  )
}

const referShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'DrawerMyCareer'
}

const getShareMessage = (isSelf: boolean): string => {
  let shareMessage = ''
  if (isSelf) {
    shareMessage = translate('pokerShots.skillScoreSelfShareFront')
  } else {
    shareMessage = translate('pokerShots.skillScoreOpponentShareFront')
  }
  return shareMessage
}

interface ISkillCardProps {
  isSelf: boolean
  isActiveStatus: boolean
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  containerStyle?: StyleProp<ViewStyle>
  isForceDark?: boolean
  isLoading?: boolean
  from: string
  isNPS?: boolean
  selectedNPSYear: string
}

export const NPSSkillCard: FC<ISkillCardProps> = (props) => {
  const {
    isSelf,
    careerData,
    selfCareerData,
    containerStyle,
    isForceDark = false,
    isLoading = false,
    from = '',
    isActiveStatus,
    isNPS = false,
    selectedNPSYear
  } = props

  const eventExtraParams = useMemo(() => ({
    source: from,
    username: selfCareerData.userName,
    user_id: selfCareerData.userId,
    opponent_username: careerData.userName,
    opponent_user_id: careerData.userId,
    is_self: isSelf
  }), [from, selfCareerData, careerData, isSelf])

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(isNPS, styleColors, isDark)

  const store = useStores()

  const viewShotRef = useRef<ViewShot>(null)
  const [isCapturingViewShot, setIsCapturingViewShot] = useState<boolean>(false)
  const branchLinkRef = useRef<string>('')

  const getBranchData = useRef(async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        'Game Career - Skill Score',
        'Game Career - Skill Score',
        referShareCustomMetadata,
        translate('pokerShots.branchShareSkillScoreFeature'),
        translate('pokerShots.branchShareSkillScoreGenericChannel'),
        translate('pokerShots.branchShareSkillScoreCampaign'),
        translate('pokerShots.branchShareSkillScoreDesktopUrl')
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }).current

  const onSharePress = useCallback(async () => {
    setIsCapturingViewShot(true)
    await getBranchData()
    const shareMessage = getShareMessage(isSelf).replace('__OPPONENT_USERNAME__', careerData.userName || 'user')
    const finalMessage = branchLinkRef.current ? shareMessage.replace('__LINK__', branchLinkRef.current) : shareMessage.replace('__LINK__', 'PokerBaazi.com')
    trackEventCleverTap(TRACK_EVENTS.SKILL_CARD_SHARE, store?.AuthStore, eventExtraParams, true, false)
    await delay(200)
    await PokerModalWinnerPopupUtils.share(finalMessage, viewShotRef)
    setIsCapturingViewShot(false)
  }, [isSelf, careerData])

  const onDownloadPress = useCallback(async () => {
    trackEventCleverTap(TRACK_EVENTS.SKILL_CARD_DOWNLOAD, store?.AuthStore, eventExtraParams, true, false)
    setIsCapturingViewShot(true)
    await delay(200)
    await PokerModalWinnerPopupUtils.download(viewShotRef, 'PokerBaazi Skill Card', '', {}, true)
    setIsCapturingViewShot(false)
  }, [eventExtraParams])

  useEffect(() => {
    if (!isLoading) {
      trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_COMPARISON_CLICKED, store?.AuthStore, {
        source: from,
        username: selfCareerData.userName,
        user_id: selfCareerData.userId,
        opponent_username: careerData.userName,
        opponent_user_id: careerData.userId,
        is_self: isSelf
      }, true, false)
    }
  }, [from, isLoading])

  return (
    <>
      <View testID={'player-stats-card'} style={[styles.StatsVersusContainerOuter, containerStyle]}>
        <ViewShot ref={viewShotRef}>
          <View style={styles.StatsVersusContainerInner}>
            <SkillCardHeader
              isSelf={isSelf}
              careerData={careerData}
              selfCareerData={selfCareerData}
              isForceDark={isForceDark}
              isLoading={isLoading}
              isNPS={isNPS}
            />
            <CustomView style={styles.VersusStatContainer}>
              <StatsHeader
                username={careerData.userName}
                selfUsername={selfCareerData.userName}
                isSelf={isSelf}
                styles={styles}
                location={careerData.location}
                selfLocation={selfCareerData.location}
                isDark={isDark}
                isNPS={isNPS}
              />
              <SkillCardNPSView
                isActiveStatus={isActiveStatus}
                isSelf={isSelf}
                careerData={careerData}
                selfCareerData={selfCareerData}
                isForceDark={isForceDark}
                isCapturingViewShot={isCapturingViewShot}
                selectedNPSYear={selectedNPSYear}
              />
            </CustomView>
            {isCapturingViewShot ? <CustomView style={styles.FooterContainer} /> : null}
          </View>
          {isCapturingViewShot
            ? (
              <View style={styles.AppLogoContainer}>
                <AppLogo pbIcon={isDark ? 'white' : 'black'} showSubTitle={false} logoStyle={styles.LogoStyle} />
              </View>
            )
            : (
              <View style={styles.ShareContainer}>
                <CustomTouchableOpacity style={styles.DownloadShareIconContainer} onPress={onSharePress}>
                  <CustomImage source={getImage('share_filled_white')} style={styles.HeaderIcon} />
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={[styles.DownloadShareIconContainer, styles.DownloadIconContainer]} onPress={onDownloadPress}>
                  <CustomImage source={getImage('download_filled_white')} style={styles.HeaderIcon} />
                </CustomTouchableOpacity>
              </View>
            )}
        </ViewShot>
        {/*{isCapturingViewShot*/}
        {/*  ? (*/}
        {/*    <View style={styles.StatsDownloading}>*/}
        {/*      <View style={styles.StatsDownloadingInner}>*/}
        {/*        <ActivityIndicator size={'large'} />*/}
        {/*      </View>*/}
        {/*    </View>*/}
        {/*  )*/}
        {/*  : null}*/}
      </View>
    </>
  )
}
