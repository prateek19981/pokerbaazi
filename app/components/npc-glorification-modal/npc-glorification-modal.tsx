import { getAvatarIcon, getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import {
  CustomImage,
  CustomImageBackground,
  CustomSafeAreaView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  IconAvatar,
  ModalAnimation,
  ModalType,
  SwipeModal
} from '@components'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { colors } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, delay, generateBranchObjectLink, REDIRECTION_TYPE, RNShare } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { RefObject, useEffect, useRef, useState } from 'react'
import ViewShot, { captureRef } from 'react-native-view-shot'
import { GlowGlareEffect } from './glow-glare-effect.tsx'
import { makeStyles } from './npc-glorification-modal.styles'

const referShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'NpcLeaderboard'
}

export const NpcGlorificationModal: React.FC = observer(() => {
  const store = useStores()
  const { npcPrize, deleteNpcPrizeData } = store.AppStateStore
  const { showNpcGlorificationModal, setShowNpcGlorificationModal } = store.NPCStore
  const [isCapturingViewShot, setIsCapturingViewShot] = useState<boolean>(false)
  const viewShotRef = useRef<ViewShot>(null)
  const currentRouteName = store.NavigationState.currentRouteName

  const styles = makeStyles(colors)
  const branchLinkRef = useRef('')
  const isFocused = useIsFocused()

  const onModalHide = (): void => {
    setShowNpcGlorificationModal(false)
    deleteNpcPrizeData()
  }

  const getBranchData = useRef(async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        'NPC Winner',
        'NPC Winner',
        referShareCustomMetadata,
        translate('npc.branchShareFeature'),
        translate('npc.branchShareGenericChannel'),
        translate('npc.branchShareCampaign'),
        translate('npc.branchShareSkillScoreDesktopUrl')
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }).current

  const { username = '', location = '', img, active_avatar, avatar_external_image, points, rank, prize, medals } = npcPrize
  const { gold, silver, bronze } = medals || {}
  const isInTop12 = rank <= 12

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
          title: 'NPC Card',
          subject: fileName,
          type: uri ? 'image/jpeg' : undefined
        }
        await RNShare.open(shareData)
      }
    } catch (e) {
      console.log('error in sharing', e)
    }
  }
  const onSharePress = async (): Promise<void> => {
    setIsCapturingViewShot(true)
    await getBranchData()
    const shareMessage = 'Celebrate your success with friends and family __LINK__'
    const finalMessage = branchLinkRef.current
      ? shareMessage.replace('__LINK__', branchLinkRef.current)
      : shareMessage.replace('__LINK__', 'PokerBaazi.com')
    await delay(200)

    await share(finalMessage, viewShotRef)
    setIsCapturingViewShot(false)
  }

  useEffect(() => {
    setIsCapturingViewShot(false)
  }, [isFocused])

  useEffect(() => {
    if (!Object.keys(npcPrize).length) setShowNpcGlorificationModal(false)
  }, [npcPrize])

  if (currentRouteName != 'Home') return
  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={showNpcGlorificationModal}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
    >
      <CustomSafeAreaView style={styles.MainContainer}>
        <CustomScrollView style={styles.ScrollViewContainer} bounces={false} contentContainerStyle={styles.ScrollViewContentContainer}>
          <ViewShot ref={viewShotRef}>
            <CustomView style={styles.TopContainer}>
              <CustomImage source={getImage('image_npc_glorification_bg')} style={styles.BgImage} resizeMode="stretch" />
              <CustomView style={styles.MiddleContainer}>
                <CustomImage
                  source={getImage(isInTop12 ? 'image_npc_trophy_qualified' : 'image_npc_trophy')}
                  style={styles.Trophy}
                  resizeMode="contain"
                />
                <CustomView style={styles.AvatarContainer}>
                  {showNpcGlorificationModal && isInTop12 && <GlowGlareEffect />}
                  <IconAvatar
                    icon={getAvatarIcon(img)}
                    style={styles.Avatar}
                    showRing={false}
                    activeAvatar={active_avatar}
                    avatarExternalImage={avatar_external_image}
                  />
                  <CustomImage
                    source={getImage(isInTop12 ? 'npc_player_golden_avatar' : 'npc_player_silver_avatar')}
                    style={styles.AvatarOutline}
                    resizeMode="contain"
                  />
                  <CustomText style={styles.RankText}>{rank}</CustomText>
                </CustomView>
                <CustomText style={styles.UserNameText}>{username}</CustomText>
                <CustomText style={styles.LocationText}>{location}</CustomText>
                <CustomImageBackground source={getImage('image_npc_medal_bg')} style={styles.MedalWrapperContainer} resizeMode="contain">
                  <CustomView style={styles.MedalWrapper}>
                    <CustomImage source={getImage('image_gold_medal')} style={styles.MedalIcon} />
                    <CustomText style={styles.MedalText}>{gold ? gold : '-'}</CustomText>
                  </CustomView>
                  <CustomView style={styles.MedalWrapper}>
                    <CustomImage source={getImage('image_silver_medal')} style={styles.MedalIcon} />
                    <CustomText style={styles.MedalText}>{silver ? silver : '-'}</CustomText>
                  </CustomView>
                  <CustomView style={styles.MedalWrapper}>
                    <CustomImage source={getImage('image_bronze_medal')} style={styles.MedalIcon} />
                    <CustomText style={styles.MedalText}>{bronze ? bronze : '-'}</CustomText>
                  </CustomView>
                </CustomImageBackground>
              </CustomView>
              <CustomView style={[styles.RewardContainer, isInTop12 && styles.GoldenContainer]}>
                <CustomImageBackground
                  style={styles.RewardTopContainer}
                  source={getImage(isInTop12 ? 'image_npc_header_golden' : 'image_npc_header_silver')}
                >
                  <CustomImage source={getImage(isInTop12 ? 'image_npc_golden_star' : 'image_npc_silver_star')} style={styles.Star} />
                  <CustomText style={[styles.RewardMainText, isInTop12 && styles.GoldenText]}>
                    {isInTop12 ? 'Top 12 on India Leaderboard' : 'Ranked on India leaderboard'}
                  </CustomText>
                  <CustomImage source={getImage(isInTop12 ? 'image_npc_golden_star' : 'image_npc_silver_star')} style={styles.Star} />
                </CustomImageBackground>
                <CustomView style={styles.RewardBottomContainer}>
                  <CustomView style={styles.RewardSubContainerLeft}>
                    <CustomImage
                      source={getImage(isInTop12 ? 'image_npc_medals_golden' : 'image_npc_medals_silver')}
                      style={styles.IconStyle}
                      resizeMode="contain"
                    />
                    <CustomView style={styles.JustifyBetween}>
                      <CustomText style={styles.RewardSubText}>{`${points}`}</CustomText>
                      <CustomText style={styles.RewardSubSecondaryText}>Points</CustomText>
                    </CustomView>
                  </CustomView>

                  <CustomView style={styles.RewardSubContainerRight}>
                    <CustomImage
                      source={getImage(isInTop12 ? 'image_npc_cash_golden' : 'image_npc_cash_silver')}
                      style={styles.IconStyle}
                      resizeMode="contain"
                    />
                    <CustomView>
                      <CustomText style={styles.RewardSubText}>{`₹${convertNumberToCommasKLC(prize)}`}</CustomText>
                      <CustomText style={styles.RewardSubSecondaryText}>Winnings</CustomText>
                    </CustomView>
                  </CustomView>
                </CustomView>
                {isInTop12 && <CustomImage style={styles.TicketImage} source={getImage('image_npc_ticket')} resizeMode="contain" />}
              </CustomView>
              {!isCapturingViewShot && (
                <CustomTouchableOpacity style={styles.CrossIcon} onPress={onModalHide}>
                  <Icon name={'header-cross'} size={20} color={colors.palette.white} />
                </CustomTouchableOpacity>
              )}
            </CustomView>
          </ViewShot>
        </CustomScrollView>
        <CustomView style={styles.BottomContainer}>
          <CustomText style={styles.BottomText}>{'Celebrate your success with friends and family'}</CustomText>
          <CustomTouchableOpacity style={styles.ShareButtomContainer} onPress={onSharePress}>
            <CustomView style={styles.Row}>
              <CustomImage source={getImage('npc_share_image')} style={styles.ShareIcon} />
              <CustomText style={styles.ShareText}>Share</CustomText>
            </CustomView>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomSafeAreaView>
    </SwipeModal>
  )
})
