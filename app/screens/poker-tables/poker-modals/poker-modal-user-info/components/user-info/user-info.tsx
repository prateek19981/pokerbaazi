import { getAvatarIcon, getImage } from '@assets'

import {
  AllInClubInfoPopUp,
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomImageSource,
  CustomLinearGradient,
  CustomPressable,
  CustomTouchableOpacity,
  Icon,
  IconAvatar,
  ReanimatedCustomImage
} from '@components'
import { ACTIVE_AVATAR, GameVariants } from '@constants'
import { IAICMemberData, PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { Device, getGameListType, getSuperScript, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, memo, useMemo } from 'react'
import { View } from 'react-native'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { FadeIn, FadeInLeft, FlipInXUp, ZoomIn } from 'react-native-reanimated'

import { getAvatarRing } from '../../../../poker-table-view/blocks/block-player/components'
import { PlayerInfoData } from '../../poker-modal-user-info.props'
import { PoyScore } from '../poy-score/poy-score.tsx'
import { styles } from './user-info.styles'

const VerifiedImage = images.image_blue_tick_verified
const ContextMenuActionsKYC: Array<ContextMenuAction> = [{ title: 'KYC verified', systemIcon: 'checkmark.seal.fill' }]

const runMeterValues = [0.333, 0.667, 1, 1.333, 1.667]

const GRADIENT_START = { x: 0, y: 0 }
const GRADIENT_END = { x: 0.6, y: 0 }
const GRADIENT_COLORS = [colors.palette.goldC9, colors.palette.brown59]

const getRunMeterImage = (value: number): undefined | CustomImageSource => {
  if (value <= -1) {
    return undefined
  }

  const closest = runMeterValues.reduce((prev, curr) => (Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev))

  switch (closest) {
    case runMeterValues[0]:
      return getImage('bbc_very_cold')
    case runMeterValues[1]:
      return getImage('bbc_cold')
    case runMeterValues[3]:
      return getImage('bbc_hot')
    case runMeterValues[4]:
      return getImage('bbc_very_hot')
    default:
      return getImage('bbc_neutral')
  }
}

interface IAllInClubMemberContainerProps {
  handleAICInfoModal: (isPowerUp?: boolean) => void
}

const AllInClubMemberContainer: FC<IAllInClubMemberContainerProps> = (props) => {
  const { handleAICInfoModal } = props
  return (
    <CustomPressable
      animationType={AnimationType.OPACITY}
      animated={true}
      useRn={false}
      style={styles.AllInClubContainer}
      onPress={() => handleAICInfoModal()}
      entering={FadeIn}
    >
      <CustomImage source={getImage('aic_member_background')} contentFit={'contain'} style={styles.AllInClubBackground} />
      <CustomImage source={getImage('aic_member_icon')} contentFit={'contain'} style={styles.AllInClubIcon} />
      <CustomFastText style={styles.AllInClubText}>All-In Club</CustomFastText>
      <Icon name={'info-icon-big'} color={colors.palette.greyA6A} size={10} />
    </CustomPressable>
  )
}

interface IPowerUpActiveContainerProps {
  handleAICInfoModal: (isPowerUp?: boolean) => void
  isOpponent: boolean
}

const PowerUpActiveContainer: FC<IPowerUpActiveContainerProps> = ({ isOpponent, handleAICInfoModal }) => (
  <CustomPressable
    animationType={AnimationType.OPACITY}
    animated={true}
    useRn={false}
    entering={FadeInLeft}
    onPress={() => handleAICInfoModal(true)}
  >
    <CustomLinearGradient start={GRADIENT_START} end={GRADIENT_END} colors={GRADIENT_COLORS} style={styles.PowerUpContainer}>
      <CustomImage contentFit={'contain'} source={getImage('aic_power_up_icon')} style={styles.PowerUpIcon} />
      <CustomFastText style={styles.PowerUpText}>Power-Up Active</CustomFastText>
      {isOpponent && <Icon name={'info-icon-big'} color={colors.palette.greyA6A} size={10} />}
    </CustomLinearGradient>
  </CustomPressable>
)

export interface UserInfoProps {
  onEditAvatar: () => void
  onRunMeterPress: () => void
  onSkillScorePress: () => void
  playerInfoModalData: PlayerInfoData
  aicData: IAICMemberData | null
}

export const UserInfo = memo((props: UserInfoProps) => {
  const { onEditAvatar, onRunMeterPress, playerInfoModalData, aicData } = props

  const {
    isOpponent = false,
    username = '',
    location = '',
    isKycComplete = 0,
    stake = '',
    stakeInBB = '',
    device = '',
    avatarId = 0,
    activeAvatar = ACTIVE_AVATAR.INTERNAL,
    avatarExternalImage = '',
    runMeterValue = 1,
    lbRank = 0,
    isOFC = false,
    skillScore = -1,
    isTourney,
    skillScoreRankDiff = 0,
    skillScoreScoreDiff = 0,
    skillScoreRank = 0,
    userId
  } = playerInfoModalData || {}

  const runMeterImage = getRunMeterImage(runMeterValue)
  const store = useStores()
  const isLoggedUserAICMember = store.AICStore?.aicMemberData?.aicActiveMember
  const { npcEnabled } = store.AppStaticConfigStore.npcGlorifyConfig ?? {}
  const showNPCRing = npcEnabled && isTourney && !!store?.AppStateStore?.npcTopRankers?.[userId]

  const displayUsername = username.substring(0, 15)
  const lbRankImage = images[getAvatarRing(lbRank)]
  const showLbRank = !isOFC && [1, 2, 3].includes(lbRank) && lbRankImage

  const ContextMenuActionsLB: Array<ContextMenuAction> = showLbRank
    ? [
      {
        title: `Running ${lbRank}${getSuperScript(lbRank)} in ${isTourney ? 'Tournament' : 'Leaderboard'}`,
        systemIcon: 'trophy.circle.fill'
      }
    ]
    : []

  const seatFrame = useMemo((): CustomImageSource => (showLbRank ? lbRankImage : images.image_frame_avatar), [lbRankImage, showLbRank])

  const UserAvatarView = (): React.JSX.Element => (
    <>
      <IconAvatar
        showRing={false}
        icon={getAvatarIcon(avatarId)}
        activeAvatar={activeAvatar}
        avatarExternalImage={avatarExternalImage}
        style={styles.PlayerIconStyle}
      />
      {showNPCRing ? <CustomImage source={getImage('npc_ring')} style={styles.CrownRing} resizeMode="contain" /> : null}
      <ContextMenu
        style={styles.AvatarRingContainer}
        actions={ContextMenuActionsLB}
        dropdownMenuMode={true}
        previewBackgroundColor={colors.palette.transparent}
      >
        <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={seatFrame} />
      </ContextMenu>
      {!isOpponent
        ? (
          <View style={styles.EditAvatarContainer}>
            <CustomImage source={images.image_edit_avatar} style={styles.EditAvatar} />
          </View>
        )
        : null}
    </>
  )

  const handleAICInfoModal = (isPowerUp = false): void => {
    const { powerUp, allInClub } = store.AppStaticConfigStore.aicConfig?.infoModalMessages || {}
    const bottomSheetData = {
      id: 'AllInClubInfoPopUp',
      header: '',
      message: '',
      children: (
        <AllInClubInfoPopUp
          isAicMember={isLoggedUserAICMember}
          isPowerUp={isPowerUp}
          message={isPowerUp ? powerUp?.message1 : allInClub?.message1}
          message2={isPowerUp ? powerUp?.message2 : allInClub?.message2}
        />
      ),
      snapPoints: [isLoggedUserAICMember ? 200 : 270],
      backgroundStyle: styles.BottomSheetBackgroundStyle,
      animationConfigs: { duration: 300 },
      containerStyle: styles.BottomSheetContainerStyle,
      handleComponent: null
    }
    store?.ToasterStore.showBottomSheetDialog(bottomSheetData)

    // Log Event
    const table = store.PokerTables.activeTable as PokerTableType
    const gameState = table?.c?.gameState
    trackEventCleverTap(
      isPowerUp ? TRACK_EVENTS.TABLE_HUD_POWERUP_INFO_CLICKED : TRACK_EVENTS.TABLE_HUD_AIC_INFO_CLICKED,
      store.AuthStore,
      {
        list_type: getGameListType(gameState),
        game_type: GameVariants[gameState?.gameId],
        big_blind: gameState?.gameBigBlind,
        min_buyin: gameState?.gameMinBuyIn,
        max_buyin: gameState?.gameMaxBuyIn,
        player: isOpponent ? 'opponent' : 'self'
      }
    )
  }

  const isAicEnabledForTable = store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable
  const isActiveAicMember = useMemo(
    () => aicData?.aicActiveMember && new Date(aicData?.membershipExpiryDate).getTime() >= Date.now(),
    [aicData]
  )
  const isPowerUpActive = useMemo(
    () => aicData?.isPowerActive && new Date(aicData?.powerUpEndTime).getTime() >= Date.now(),
    [aicData]
  )

  return (
    <View style={styles.UserContainer}>
      {isActiveAicMember && isAicEnabledForTable && <AllInClubMemberContainer handleAICInfoModal={handleAICInfoModal} />}
      <View style={styles.UserInfoContainerParent}>
        <View style={styles.Container}>
          <View style={styles.UserAvatarInfoContainer}>
            <CustomTouchableOpacity
              style={styles.AvatarContainer}
              activeOpacity={isOpponent ? 1 : 0.6}
              onPress={!isOpponent ? onEditAvatar : undefined}
            >
              <UserAvatarView />
            </CustomTouchableOpacity>
          </View>
          <View style={styles.UserInfoStatsContainer}>
            <View style={styles.UserStateContainer}>
              <View style={styles.UserInfoContainer}>
                <View style={styles.UsernameContainer}>
                  <CustomFastText style={styles.UserDetailText}>{displayUsername}</CustomFastText>
                  {isOFC
                    ? null
                    : (
                      <CustomTouchableOpacity onPress={onRunMeterPress} style={styles.RunMeterImageContainer}>
                        {runMeterImage
                          ? (
                            <ReanimatedCustomImage
                              source={runMeterImage}
                              style={styles.BadgeImage}
                              entering={Device.isIOS ? FlipInXUp : ZoomIn}
                            />
                          )
                          : (
                            <View style={styles.BadgeImage} />
                          )}
                      </CustomTouchableOpacity>
                    )}
                  {isKycComplete === 1
                    ? (
                      <ContextMenu
                        actions={ContextMenuActionsKYC}
                        dropdownMenuMode={true}
                        previewBackgroundColor={colors.palette.transparent}
                      >
                        <CustomImage source={VerifiedImage} style={styles.BadgeImage} />
                      </ContextMenu>
                    )
                    : null}
                </View>
                <View style={styles.StakesContainer}>
                  <CustomFastText style={[styles.UserDetailText, styles.StakeText]}>{`₹${stake}`}</CustomFastText>
                  {isOFC ? null : <CustomFastText style={[styles.UserDetailText, styles.StakeInBBText]}>{`(${stakeInBB})`}</CustomFastText>}
                </View>
                {isTourney
                  ? (
                    <PoyScore
                      skillScoreRankDiff={skillScoreRankDiff}
                      skillScoreScoreDiff={skillScoreScoreDiff}
                      skillScoreRank={skillScoreRank}
                      skillScore={skillScore}
                    />
                  )
                  : (isPowerUpActive && isAicEnabledForTable)
                    ? <PowerUpActiveContainer isOpponent={isOpponent} handleAICInfoModal={handleAICInfoModal} />
                    : null
                }
              </View>
              <View style={styles.LocationDeviceContainer}>
                <CustomFastText style={[styles.UserDetailText, styles.UserLocationText]} numberOfLines={1} ellipsizeMode={'tail'}>
                  {location}
                </CustomFastText>
                <CustomFastText style={styles.DeviceText}>{`Device: ${device}`}</CustomFastText>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
})
