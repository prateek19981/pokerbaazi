import { getAvatarIcon, getImage } from '@assets'

import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView, Icon, IconAvatar } from '@components'
import { config } from '@config'
import { ACTIVE_AVATAR, GAME_ID, GameVariantColorPresets, GameVariants } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import {
  convertNumberToCommasKLC,
  DATE_FORMAT,
  Device,
  generateBranchObjectLink,
  REDIRECTION_TYPE,
  TRACK_EVENTS,
  trackEventCleverTap,
  transformDateTime
} from '@utils'
import React, { FC, memo, useRef } from 'react'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

import { parseAPIHandHistory, transformHandHistory } from '@baazi-games/pb-hand-replayer'
import { PokerModalWinnerPopupUtils } from '../../../poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.utils'
import { makeStyles } from './splash-list-item.styles'
import { HandHistory } from '@baazi-games/pb-hand-replayer/src/typings'
import { SplashDistributionProps } from '../splash-distribution-modal'

export interface Winner {
  rank: number
  avatarImg: string
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  username: string
  userId: number
  splashAmount: number
  splashContestedAmount: number
}

export interface SplashListItemProps {
  onPressShowDistributionModal?: (data: SplashDistributionProps) => void
  isGlobalList: boolean
  isBiggestSplash: boolean
  handTime: string
  handId: string
  miniGameTypeId: number
  bigBlind: number
  smallBlind: number
  isMegaSplash: boolean
  totalSplashAmount: number
  splashSharedAmount: number
  splashSharedUsers: number
  winners: Winner[]
}

const getBlindsText = (sb: number = 1, bb: number = 1): string => {
  if (sb && bb) {
    const smallBlindText = convertNumberToCommasKLC(sb || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(bb || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return '1/1'
  }
}

interface IGameTypeBadgeProps {
  gameId: number
  styles: {
    GameTypeBadge?: ViewStyle
    GameTypeBadgeText?: TextStyle
  }
}

const GameTypeBadge: FC<IGameTypeBadgeProps> = (props) => {
  const { gameId, styles } = props
  if (![GAME_ID.HOLD_EM, GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6, GAME_ID.SUPER_HOLD_EM].includes(gameId)) {
    return null
  }
  return (
    <CustomView style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[gameId].toUpperCase()}</CustomFastText>
    </CustomView>
  )
}

interface StakesContainerProps {
  smallBlind: number
  bigBlind: number
  styles: {
    StakesContainer?: ViewStyle
    StakesTextContainer?: TextStyle
    RupeeCoinImage?: ImageStyle
    StakesText?: TextStyle
    BiggestSplashStakesText?: TextStyle
  }
  isBiggestSplash: boolean
}

const StakesContainer: FC<StakesContainerProps> = (props) => {
  const { smallBlind, bigBlind, styles, isBiggestSplash } = props
  return (
    <CustomView style={styles.StakesContainer}>
      <CustomImage source={getImage('image_games_chip')} style={styles.RupeeCoinImage} />
      <CustomView style={styles.StakesTextContainer}>
        <CustomFastText style={[styles.StakesText, isBiggestSplash && styles.BiggestSplashStakesText]}>
          {getBlindsText(Number(smallBlind), Number(bigBlind))}
        </CustomFastText>
      </CustomView>
    </CustomView>
  )
}

const dashText = Array(Math.round(Device.screenWidth / 5))
  .fill(0)
  .map(() => '-')
  .join(' ')

interface IDownloadUrlExtraParams {
  handDetails: HandHistory
  gameNameType: 'ring'
}

const getDownloadUrl = async (referralCode: string, extraParams: IDownloadUrlExtraParams): Promise<string> => {
  const referLinkTitle = translate('splashThePot.referLinkTitle')
  const referLinkDescription = translate('splashThePot.referLinkDescription')
  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'GuestLoginMobileNumber',
    sign_up_code: referralCode,
    extra_params: extraParams ? JSON.stringify(extraParams) : undefined
  }

  const downloadData = await generateBranchObjectLink(
    referLinkTitle,
    referLinkDescription,
    referShareCustomMetadata,
    translate('splashThePot.branchShareReferFeature'),
    translate('splashThePot.branchShareReferGenericChannel'),
    translate('splashThePot.branchShareReferCampaign'),
    translate('splashThePot.branchShareReferDesktopUrl'),
    config.HAND_REPLAYER_URL
  )
  return downloadData.url
}

const SplashListItemComponent: FC<SplashListItemProps> = (props) => {
  const {
    onPressShowDistributionModal,
    isBiggestSplash = false,
    isGlobalList,
    handTime,
    handId,
    miniGameTypeId,
    bigBlind,
    smallBlind,
    isMegaSplash,
    totalSplashAmount,
    splashSharedAmount,
    splashSharedUsers,
    winners
  } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const downloadUrl = useRef('')
  downloadUrl.current = ''
  const userData = winners.length === 1 ? winners[0] : winners.find((item) => item.rank === 1)
  const finalHandTime = transformDateTime(handTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.MMM_D_yyyy_hh_mm_A)

  const onShareButtonPress = async (): Promise<void> => {
    if (!downloadUrl.current) {
      const { userNickname, avatarId, activeAvatar, avatarExternalImage } = store.AuthStore

      const referralCode = await store.ReferralStore.fetchReferralCode()
      const handDetailResponse = await store.GamingHistoryStore.getHandHistoryDetail('zoompoker', null, handId)

      const { detailList, summaryList } = handDetailResponse
      const handData = parseAPIHandHistory(
        {
          splashDropped: true,
          megaSplashDropped: isMegaSplash,
          splashAmount: totalSplashAmount,
          handId: handDetailResponse.handId
        },
        detailList,
        summaryList
      )
      const handDetails: HandHistory = transformHandHistory(handData, userNickname, avatarId, activeAvatar, avatarExternalImage)

      downloadUrl.current = await getDownloadUrl(referralCode.referralCode || '', { handDetails, gameNameType: 'ring' })
    }

    const referShareMessage = isGlobalList
      ? translate('splashThePot.referShareGlobalSplashWinnings')
      : translate('splashThePot.referShareMySplashWinnings')

    const message = referShareMessage.replace('__DOWNLOAD_LINK__', downloadUrl.current)
    const eventData = {
      game_type: GameVariants[miniGameTypeId] || null,
      big_blind: bigBlind
    }
    await PokerModalWinnerPopupUtils.share(message, null, 'PokerBaazi-Splash-Winner', TRACK_EVENTS.STP_REPLAYER_CLICKED, eventData)
    trackEventCleverTap(TRACK_EVENTS.STP_REPLAYER_CLICKED, store.AuthStore, {
      action: 'share',
      hand_type: isBiggestSplash ? 'biggest_splash' : 'normal_splash'
    })
  }

  const onReplayHandButtonPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.STP_REPLAYER_CLICKED, store.AuthStore, {
      action: 'replay_hand',
      hand_type: isBiggestSplash ? 'biggest_splash' : 'normal_splash'
    })
    const params = {
      handData: {
        gameId: handId,
        splashDropped: true,
        megaSplashDropped: isMegaSplash,
        splashAmount: totalSplashAmount,
        miniGameTypeId: miniGameTypeId,
        smallBlind,
        bigBlind
      },
      isAPIHandHistory: true,
      gameName: 'ring',
      isInteractiveRitEnabled: store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
    }
    navigation.navigate('PokerTableReplayer', params)
  }

  const buttonText = winners?.length > 1  ? `+${winners.length - 1} more` : 'Details'

  return (
    <CustomView style={[styles.Container, isBiggestSplash && styles.BiggestSplashContainer]}>
      {isBiggestSplash && (
        <CustomView style={styles.BiggestSplashHeadingContainer}>
          <CustomFastText style={styles.BiggestSplashHeadingText}>Biggest Splash</CustomFastText>
        </CustomView>
      )}
      <CustomView style={[styles.SplashItemContainer, isBiggestSplash && styles.BiggestSplashItemContainer]}>
        <CustomView style={styles.GameTagAndStakeContainer}>
          <GameTypeBadge gameId={miniGameTypeId} styles={styles} />
          <StakesContainer smallBlind={smallBlind} bigBlind={bigBlind} styles={styles} isBiggestSplash={isBiggestSplash} />
        </CustomView>
        <CustomFastText
          style={[styles.DashedText, isBiggestSplash && styles.BiggestSplashDashText]}
          numberOfLines={1}
          ellipsizeMode={'clip'}
        >
          {dashText}
        </CustomFastText>
        <CustomView style={styles.SplashInfoContainer}>
          <CustomView style={styles.UserIconAndInfoContainer}>
            <CustomView style={styles.UserIconContainer}>
              <IconAvatar
                icon={getAvatarIcon(parseInt(userData?.avatarImg || '0'))}
                showRing={true}
                style={styles.AvatarIcon}
                activeAvatar={userData?.activeAvatar}
                avatarExternalImage={userData?.avatarExternalImage}
              />
            </CustomView>
            <CustomView style={styles.UserInfoContainer}>
              <CustomView style={styles.UserNameAndMoreContainer}>
                <CustomView style={styles.UserNameContainer}>
                  <CustomFastText
                    style={[styles.UserNameText, isBiggestSplash && styles.BiggestSplashUserNameText]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {userData?.username}
                  </CustomFastText>
                </CustomView>
                <CustomTouchableOpacity
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                  style={styles.MorePlayersContainer}
                  onPress={() => onPressShowDistributionModal?.({
                    winners: winners,
                    splashSharedUsers: splashSharedUsers,
                    splashSharedAmount: splashSharedAmount
                  })}
                >
                  <CustomFastText style={styles.MorePlayerText}>{buttonText}</CustomFastText>
                </CustomTouchableOpacity>
              </CustomView>
              <CustomView style={styles.HandTimeContainer}>
                <CustomFastText style={[styles.HandTimeText, isBiggestSplash && styles.BiggestSplashHandTimeText]}>
                  {finalHandTime}
                </CustomFastText>
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomView style={styles.SplashAmtContainer}>
            <CustomView style={styles.AmtContainer}>
              <CustomImage source={getImage('image_games_tournament_entry')} style={styles.RupeeCoinImage} />
              <CustomFastText
                style={[
                  isMegaSplash ? styles.MegaSplashAmountText : styles.SplashAmountText,
                  isBiggestSplash && styles.BiggestSplashAmountText
                ]}
              >
                {`₹${convertNumberToCommasKLC(totalSplashAmount, false, true, true)}`}
              </CustomFastText>
            </CustomView>
            <CustomView style={styles.SplashOrMegaSplashContainer}>
              <CustomFastText
                style={[isMegaSplash ? styles.MegaSplashText : styles.SplashText, isBiggestSplash && styles.BiggestSplashText]}
              >
                {isMegaSplash ? 'Mega Splash' : 'Splash'}
              </CustomFastText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={[styles.ActionsContainer, isBiggestSplash && styles.BiggestSplashActionContainer]}>
          {store.AppStaticConfigStore.handReplayerConfig?.sharingEnabled
            ? (
              <>
                <CustomTouchableOpacity style={styles.ShareContainer} onPress={onShareButtonPress}>
                  <CustomView style={styles.ShareIconTextContainer}>
                    <CustomView style={styles.ShareIconContainer}>
                      <Icon name={'icon-share'} color={isBiggestSplash ? colors.palette.greyF2 : colors.palette.blue04} size={14} />
                    </CustomView>
                    <CustomView style={styles.ShareTextContainer}>
                      <CustomFastText style={[styles.ActionItemText, isBiggestSplash && styles.BiggestSplashActionItemText]}>
                        Share
                      </CustomFastText>
                    </CustomView>
                  </CustomView>
                </CustomTouchableOpacity>
                <CustomView style={[styles.VerticalDash, isBiggestSplash && styles.BiggestSplashVerticalDash]} />
              </>
            )
            : null}

          <CustomTouchableOpacity style={styles.HandReplayContainer} onPress={onReplayHandButtonPress}>
            <CustomView style={styles.HandReplayIconTextContainer}>
              <CustomView style={styles.HandReplayIconContainer}>
                <CustomView style={styles.PlayButton}>
                  <Icon name="media-play" size={8} color={colors.palette.white} />
                </CustomView>
              </CustomView>
              <CustomView style={styles.HandReplayTextContainer}>
                <CustomFastText style={[styles.ActionItemText, isBiggestSplash && styles.BiggestSplashActionItemText]}>
                  Replay Hand
                </CustomFastText>
              </CustomView>
            </CustomView>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}

export const SplashListItem = memo(SplashListItemComponent)
