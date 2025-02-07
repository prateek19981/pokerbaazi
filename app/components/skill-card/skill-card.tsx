import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { ESkillScorePlayerType } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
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
  CustomShadowedView,
  CustomTouchableOpacity
} from '../custom-native-components'
import { Icon } from '../icon'
import { ISkillCardFlipViewRef, SkillCardFlipView } from '../skill-card-flip-view'
import { TriangleDown, TriangleUp } from '../shapes'
import { SkillScore } from '../skill-score'

import { AVATAR_CROWN_GRADIENT_COLORS, AVATAR_GRADIENT_COLORS, makeStyles } from './skill-card.styles'

enum AheadCrown {
  NONE = 0,
  OPPONENT = 1,
  SELF = 2
}

const getAheadCrown = (isSelf: boolean, skillScore: number, selfSkillScore: number): AheadCrown => {
  if (isSelf) {
    return AheadCrown.NONE
  } else if (skillScore > selfSkillScore) {
    return AheadCrown.OPPONENT
  } else if (skillScore < selfSkillScore) {
    return AheadCrown.SELF
  }
  return AheadCrown.NONE
}

interface ISkillCardAvatarProps {
  isForceDark: boolean
  avatarId: number
  isLoading: boolean
  skillScore: number
  showAheadCrown: boolean
}

const SkillCardAvatar: FC<ISkillCardAvatarProps> = (props) => {
  const { isForceDark, avatarId, isLoading, skillScore = 0, showAheadCrown } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  return (
    <View>
      <CustomLinearGradient
        style={styles.AvatarRing}
        colors={showAheadCrown ? AVATAR_CROWN_GRADIENT_COLORS : AVATAR_GRADIENT_COLORS}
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
      {showAheadCrown ? <CustomImage source={getImage('skill_card_ahead_crown')} resizeMode={'contain'} style={styles.Crown} /> : null}
      <SkillScore
        containerStyle={styles.SkillScoreContainer}
        textContainerStyle={styles.SkillScoreTextContainer}
        isLoading={isLoading}
        skillScore={skillScore}
        playerType={ESkillScorePlayerType.GENERIC}
      />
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
  styles: {
    VersusImage: ImageStyle
    UserNameContainer: ViewStyle
    UserNameText: TextStyle
    UserNameTextSelf: TextStyle
    UserNameTextSelfCenter: TextStyle
    UserNameInnerContainer: ViewStyle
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
      <View style={styles.UserNameInnerContainer}>
        <CustomFastText style={isSelf ? styles.UserNameTextSelfCenter : styles.UserNameTextSelf} numberOfLines={1} ellipsizeMode={'tail'}>
          {selfUsername}
        </CustomFastText>
        <CustomFastText style={isSelf ? styles.LocationTextSelfCenter : styles.LocationTextSelf} numberOfLines={1} ellipsizeMode={'tail'}>
          {selfLocationFormatted}
        </CustomFastText>
      </View>
    </View>
  )
}

const getHeaderBG = (isSelf: boolean): CustomImageSource => {
  if (isSelf) {
    return getImage('skill_card_header_self_bg_dark')
  } else {
    return getImage('skill_card_header_bg_dark')
  }
}

interface ISkillCardHeaderProps {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isSelf: boolean
  isForceDark: boolean
  isLoading: boolean
  onSkillScoreHelperPress: () => void
}

const SkillCardHeader: FC<ISkillCardHeaderProps> = (props) => {
  const { isSelf, careerData, selfCareerData, isForceDark, isLoading, onSkillScoreHelperPress } = props

  const store = useStores()
  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const aheadCrown = getAheadCrown(isSelf, careerData.skillScore, selfCareerData.skillScore)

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
              <CustomImageBackground source={getImage('skill_card_rank_red_bg')} resizeMode={'contain'} style={styles.RankContainer}>
                <CustomFastText style={styles.RankTextLabel}>{'Rank: '}</CustomFastText>
                <CustomFastText style={styles.RankText}>{careerData.skillScoreRank ? convertNumberToCommasKLC(careerData.skillScoreRank, false, true, true, false) : '-'}</CustomFastText>
              </CustomImageBackground>
              <SkillCardAvatar
                isForceDark={isForceDark}
                avatarId={Number(careerData.image)}
                isLoading={isLoading}
                skillScore={careerData.skillScore}
                showAheadCrown={aheadCrown === AheadCrown.OPPONENT}
              />
            </View>
            <View style={styles.HeaderLabelContainer}>
              <View style={styles.HeaderDivider} />
              <CustomTouchableOpacity style={styles.Parallelogram} onPress={onSkillScoreHelperPress} activeOpacity={0.95}>
                <TriangleDown style={styles.ParallelogramLeft} />
                <TriangleUp style={styles.ParallelogramRight} />
                <View style={styles.ParallelogramInner}>
                  <CustomFastText style={styles.SkillText}>POY</CustomFastText>
                  <View style={styles.ScoreTextContainer}>
                    <CustomFastText style={styles.ScoreText}>Points</CustomFastText>
                    <Icon name={'info-icon-big'} color={isDark ? colors.palette.greyD3D : colors.palette.blue04} size={8} />
                  </View>
                </View>
              </CustomTouchableOpacity>
            </View>
          </>
        )}
      <View style={styles.VersusDataHeaderColumn}>
        <CustomImageBackground source={getImage('skill_card_rank_blue_bg')} resizeMode={'contain'} style={styles.RankContainer}>
          <CustomFastText style={styles.RankTextLabel}>{'Rank: '}</CustomFastText>
          <CustomFastText style={styles.RankText}>{selfCareerData.skillScoreRank ? convertNumberToCommasKLC(selfCareerData.skillScoreRank, false, true, true, false) : '-'}</CustomFastText>
        </CustomImageBackground>
        <SkillCardAvatar
          isForceDark={isForceDark}
          avatarId={Number(store.AuthStore.avatarId)}
          isLoading={isLoading}
          skillScore={selfCareerData.skillScore}
          showAheadCrown={aheadCrown === AheadCrown.SELF}
        />
      </View>
    </CustomImageBackground>
  )
}

const referShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'DrawerMyCareer'
}

const getShareMessage = (isSelf: boolean, flipValue: number): string => {
  let shareMessage = ''
  if (isSelf) {
    flipValue === 0
      ? shareMessage = translate('pokerShots.skillScoreSelfShareFront')
      : shareMessage = translate('pokerShots.skillScoreSelfShareBack')
  } else {
    flipValue === 0
      ? shareMessage = translate('pokerShots.skillScoreOpponentShareFront')
      : shareMessage = translate('pokerShots.skillScoreOpponentShareBack')
  }
  return shareMessage
}

interface ISkillCardProps {
  isSelf: boolean
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  containerStyle?: StyleProp<ViewStyle>
  isForceDark?: boolean
  isLoading?: boolean
  onSkillBoardPress?: () => void
  isTutorialShown?: boolean
  from: string
  onSkillScoreHelperPress: () => void
}

export const SkillCard: FC<ISkillCardProps> = (props) => {
  const {
    isSelf,
    careerData,
    selfCareerData,
    containerStyle,
    isForceDark = false,
    isLoading = false,
    onSkillBoardPress,
    isTutorialShown = false,
    from = '',
    onSkillScoreHelperPress
  } = props

  const eventExtraParams = useMemo(() => ({
    source: from,
    username: selfCareerData.userName,
    user_id: selfCareerData.userId,
    skill_score: selfCareerData.skillScore,
    opponent_username: careerData.userName,
    opponent_user_id: careerData.userId,
    opponent_skill_score: careerData.skillScore,
    is_self: isSelf
  }), [from, selfCareerData, careerData, isSelf])

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const skillCardFlipViewRef = useRef<ISkillCardFlipViewRef>(null)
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

  const onHelperPress = useRef((): void => {
    trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_INFO_CLICKED, store?.AuthStore, { ...eventExtraParams, tool_tips: 'skill_card'  }, true, false)
    onSkillScoreHelperPress?.()
  }).current

  const onSharePress = useCallback(async () => {
    setIsCapturingViewShot(true)
    await getBranchData()
    const flipValue: number = skillCardFlipViewRef.current?.getCurrentFlipValue() || 0
    const shareMessage = getShareMessage(isSelf, flipValue).replace('__OPPONENT_USERNAME__', careerData.userName || 'user')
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
    await PokerModalWinnerPopupUtils.download(viewShotRef, 'PokerBaazi Skill Card', '', {}, false)
    await skillCardFlipViewRef.current?.flipContainer?.(false)
    await PokerModalWinnerPopupUtils.download(viewShotRef, 'PokerBaazi Skill Card', '', {}, true)
    await skillCardFlipViewRef.current?.flipContainer?.(false)
    setIsCapturingViewShot(false)
  }, [eventExtraParams])

  const flipContainer = useRef(() => {
    skillCardFlipViewRef.current?.flipContainer?.()
  }).current

  const onPressSkillBoard = useCallback(() => {
    if (onSkillBoardPress) {
      onSkillBoardPress()
    } else {
      navigation.navigate('PoyLeaderboard')
    }
  }, [onSkillBoardPress, eventExtraParams])

  useEffect(() => {
    if (!isLoading) {
      trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_COMPARISON_CLICKED, store?.AuthStore, {
        source: from,
        username: selfCareerData.userName,
        user_id: selfCareerData.userId,
        skill_score: selfCareerData.skillScore,
        opponent_username: careerData.userName,
        opponent_user_id: careerData.userId,
        opponent_skill_score: careerData.skillScore,
        is_self: isSelf
      }, true, false)
    }
  }, [from, isLoading])

  return (
    <>
      <View style={[styles.StatsVersusContainerOuter, containerStyle]}>
        <ViewShot ref={viewShotRef}>
          <View style={styles.StatsVersusContainerInner}>
            <SkillCardHeader
              isSelf={isSelf}
              careerData={careerData}
              selfCareerData={selfCareerData}
              isForceDark={isForceDark}
              isLoading={isLoading}
              onSkillScoreHelperPress={onHelperPress}
            />
            <CustomShadowedView style={styles.VersusStatContainer}>
              <StatsHeader
                username={careerData.userName}
                selfUsername={selfCareerData.userName}
                isSelf={isSelf}
                styles={styles}
                location={careerData.location}
                selfLocation={selfCareerData.location}
                isDark={isDark}
              />
              <SkillCardFlipView
                ref={skillCardFlipViewRef}
                isSelf={isSelf}
                careerData={careerData}
                selfCareerData={selfCareerData}
                isForceDark={isForceDark}
                isTutorialShown={isTutorialShown}
                isCapturingViewShot={isCapturingViewShot}
              />
            </CustomShadowedView>
            <View style={styles.FooterContainer}>
              {!isCapturingViewShot
                ? (
                  <>
                    <CustomTouchableOpacity style={styles.SkillScoreBoardContainer} onPress={flipContainer}>
                      <CustomImage source={getImage('image_nps_tap_flip')} style={styles.TapToFlipImage}/>
                      <CustomFastText style={styles.SkillScoreBoardText}>{'Tap to flip card'}</CustomFastText>
                    </CustomTouchableOpacity>
                    <CustomTouchableOpacity style={styles.SkillScoreBoardContainer} onPress={onPressSkillBoard} hitSlop={{right: 10, left: 10, top: 10, bottom: 10}}>
                      <CustomFastText style={styles.SkillScoreBoardText}>{'POY Leaderboard ->'}</CustomFastText>
                    </CustomTouchableOpacity>
                  </>
                )
                : null}
            </View>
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
          {!isCapturingViewShot && isSelf
            ? (
              <CustomTouchableOpacity style={styles.SkillScoreContainerSelf} onPress={onSkillScoreHelperPress}>
                <CustomFastText style={styles.SkillScoreContainerSelfText}>{'POY POINTS'}</CustomFastText>
                <Icon name={'info-icon-big'} color={colors.palette.white} size={10} />
              </CustomTouchableOpacity>
            )
            : null}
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
