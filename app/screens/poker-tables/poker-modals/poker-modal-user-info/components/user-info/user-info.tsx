import React, { memo, useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { FlipInXUp, ZoomIn } from 'react-native-reanimated'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'

import {
  CustomFastText,
  CustomImage,
  CustomImageSource,
  CustomTouchableOpacity,
  IconAvatar,
  ReanimatedCustomImage,
  SkillScore,
  Tooltip,
  TooltipRef
} from '@components'
import { Device, getSuperScript, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ACTIVE_AVATAR, ESkillScorePlayerType } from '@constants'
import { getAvatarIcon, getImage } from '@assets'
import { colors } from '@theme'

import { getAvatarRing } from '../../../../poker-table-view/blocks/block-player/components'
import { PlayerInfoData } from '../../poker-modal-user-info.props'
import { styles } from './user-info.styles'
import { useStores } from '@models'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PoyScore } from '../poy-score/poy-score'

const VerifiedImage = images.image_blue_tick_verified
const ContextMenuActionsKYC: Array<ContextMenuAction> = [{ title: 'KYC verified', systemIcon: 'checkmark.seal.fill' }]

const runMeterValues = [0.333, 0.667, 1, 1.333, 1.667]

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

export interface UserInfoProps {
  onEditAvatar: () => void
  onRunMeterPress: () => void
  onSkillScorePress: () => void
  playerInfoModalData: PlayerInfoData
}

export const UserInfo = memo((props: UserInfoProps) => {
  const { onEditAvatar, onRunMeterPress, onSkillScorePress, playerInfoModalData } = props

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
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState
  const { npcEnabled, avatarTooltipTitle = 'NPC CONTENDER'} = store.AppStaticConfigStore.npcGlorifyConfig ?? {}
  const showNPCRing = npcEnabled && gameState?.isTourney && !!store?.AppStateStore?.npcTopRankers?.[userId]
  const tooltipRef = useRef<TooltipRef>(null)
  const badgeTitle = showNPCRing ? avatarTooltipTitle : store.PokerShuffledStore.getBadgeTitle(avatarId)

  const displayUsername = username.substring(0, 15)
  const lbRankImage = images[getAvatarRing(lbRank)]
  const showLbRank = !isOFC && [1, 2, 3].includes(lbRank) && lbRankImage
  const rankText: string = showLbRank ? getSuperScript(lbRank) : ''

  const ContextMenuActionsLB: Array<ContextMenuAction> = showLbRank
    ? [{ title: `Running ${lbRank}${rankText} in Leaderboard`, systemIcon: 'trophy.circle.fill' }]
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
      {showNPCRing ? <CustomImage source = {getImage('npc_ring')} style={styles.CrownRing} resizeMode='contain' /> : null}
      <ContextMenu
        style={styles.AvatarRingContainer}
        actions={ContextMenuActionsLB}
        dropdownMenuMode={true}
        previewBackgroundColor={colors.palette.transparent}
      >
        <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={seatFrame} />
      </ContextMenu>
      {!isOpponent ?
        <View style={styles.EditAvatarContainer}>
          <CustomImage source={images.image_edit_avatar} style={styles.EditAvatar} />
        </View>
        : null}
    </>
  )

  const onShuffledBadgeTooltipOpen = (): void => {
    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState

    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_OPPONENT_BADGE_CLICKED, store.AuthStore, {
      badge_name: badgeTitle,
      list_type: PokerGameUtils.getGameNameFromGameState(gameState),
      game_type: gameState?.gameId,
      big_blind: gameState?.gameBigBlind,
      min_buyin: gameState?.gameMinBuyIn,
      buyin: gameState?.gameMaxBuyIn,
      max_player: table?.numberOfSeats,
      active_player: gameState?.userSeats?.length
    })
  }
  useEffect(() => {
    let tooltipAutoShow: Timeout
    let tooltipAutoHide: Timeout

    if (store.PokerShuffledStore.shouldShowShuffledAvatarNameToOpponent() && badgeTitle && isOpponent) {
      tooltipAutoShow = setTimeout(() => tooltipRef.current?.toggleTooltip(true), 0) // TODO: find a better way to do this
      store.PokerShuffledStore.updateOpponentHasViewedMsg()
      tooltipAutoHide = setTimeout(() => tooltipRef.current?.toggleTooltip(false), 5000)
    }
    return () => {
      tooltipAutoShow && clearTimeout(tooltipAutoShow)
      tooltipAutoHide && clearTimeout(tooltipAutoHide)
    }
  }, [])

  return (
    <View style={styles.Container}>
      <View style={styles.UserAvatarInfoContainer}>
        {isOpponent && badgeTitle ?
          <Tooltip
            direction='up'
            ref={tooltipRef}
            closeOnlyOnBackdropPress={false}
            onOpen={onShuffledBadgeTooltipOpen}
            overlayColor={colors.palette.transparent}
            backgroundColor={colors.palette.grey744}
            containerStyle={styles.TooltipContainer}
            popover={<CustomFastText style={styles.ShuffledText}>{badgeTitle}</CustomFastText>}
          >
            <View style={styles.AvatarContainer}>
              <UserAvatarView />
            </View>
          </Tooltip>
          :
          <CustomTouchableOpacity
            style={styles.AvatarContainer}
            activeOpacity={isOpponent ? 1 : 0.6}
            onPress={!isOpponent ? onEditAvatar : undefined}
          >
            <UserAvatarView />
          </CustomTouchableOpacity>
        }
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
                        <ReanimatedCustomImage source={runMeterImage} style={styles.BadgeImage} entering={Device.isIOS ? FlipInXUp : ZoomIn} />
                      )
                      : (
                        <View style={styles.BadgeImage} />
                      )}
                  </CustomTouchableOpacity>
                )}
              {isKycComplete === 1
                ? (
                  <ContextMenu actions={ContextMenuActionsKYC} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent}>
                    <CustomImage source={VerifiedImage} style={styles.BadgeImage} />
                  </ContextMenu>
                )
                : null}
            </View>
            <View style={styles.StakesContainer}>
              <CustomFastText style={[styles.UserDetailText, styles.StakeText]}>{`₹${stake}`}</CustomFastText>
              {isOFC ? null : <CustomFastText style={[styles.UserDetailText, styles.StakeInBBText]}>{`(${stakeInBB})`}</CustomFastText>}
            </View>
          </View>

          <View style={styles.LocationDeviceContainer}>
            <CustomFastText style={[styles.UserDetailText, styles.UserLocationText]} numberOfLines={1} ellipsizeMode={'tail'}>
              {location}
            </CustomFastText>
            <CustomFastText style={styles.DeviceText}>{`Device: ${device}`}</CustomFastText>
          </View>
        </View>
        {isTourney ? <PoyScore skillScoreRankDiff={skillScoreRankDiff} skillScoreScoreDiff={skillScoreScoreDiff} skillScoreRank={skillScoreRank} skillScore={skillScore}/> : null}
      </View>
    </View>
  )
})
