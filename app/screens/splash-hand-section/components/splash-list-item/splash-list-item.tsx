import React, { memo, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomView, CustomTouchableOpacity, IconAvatar, Icon, CustomImage, CustomFastText } from '@components'
import { DATE_FORMAT, transformDateTime, REDIRECTION_TYPE, generateBranchObjectLink, TRACK_EVENTS, trackEventCleverTap, Device, convertNumberToCommasKLC } from '@utils'
import { GAME_ID, GameVariantColorPresets, GameVariants, ACTIVE_AVATAR } from '@constants'
import { getAvatarIcon, getImage } from '@assets'
import { config } from '@config'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { parseAPIHandHistory, transformHandHistory } from '../../../../hand-replayer'
import { PokerModalWinnerPopupUtils } from '../../../poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.utils'
import { makeStyles } from './splash-list-item.styles'

export interface Winner {
  rank: number
  avatarImg: string
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  username: string
  userId: number
  splashAmount: number
}

export interface SplashListItemProps {
  onPressShowDistributionModal: (winners: Winner[]) => void
  isGlobalList: boolean
  isBiggestSplash: boolean
  handTime: string
  handId: string
  miniGameTypeId: number
  bigBlind: number
  smallBlind: number
  isMegaSplash: boolean
  totalSplashAmount: number
  winners: Winner[]
}

const GameTypeBadge = ({ gameId, styles }) => {
  if (![GAME_ID.HOLD_EM, GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6, GAME_ID.SUPER_HOLD_EM].includes(gameId)) {
    return null
  }
  return (
    <CustomView style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
      <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId].toUpperCase()}</CustomText>
    </CustomView>
  )
}

const StakesContainer = ({ smallBlind, bigBlind, styles, isBiggestSplash }) => {
  return (
    <CustomView style={styles.StakesContainer}>
      <CustomImage source={getImage('image_games_chip')} style={styles.RupeeCoinImage} />
      <CustomView style={styles.StakesTextContainer}>
        <CustomText style={[styles.StakesText, isBiggestSplash && styles.BiggestSplashStakesText]}>
          {smallBlind}/{bigBlind}
        </CustomText>
      </CustomView>
    </CustomView>
  )
}

const dashText = Array(Math.round(Device.screenWidth / 5)).fill(0).map(() => ('-')).join(' ')

const getDownloadUrl = async (referralCode = '', extraParams: any ) => {

  const referLinkTitle = translate(`splashThePot.referLinkTitle`)
  const referLinkDescription = translate(`splashThePot.referLinkDescription`).replace(
    '__REFERRAL_CODE__',
    referralCode,
  )
  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'GuestLoginMobileNumber',
    sign_up_code: referralCode,
    extra_params: extraParams ? JSON.stringify(extraParams) : undefined,
  }

  const downloadData = await generateBranchObjectLink(
    referLinkTitle,
    referLinkDescription,
    referShareCustomMetadata,
    translate(`splashThePot.branchShareReferFeature`),
    translate(`splashThePot.branchShareReferGenericChannel`),
    translate(`splashThePot.branchShareReferCampaign`),
    translate(`splashThePot.branchShareReferDesktopUrl`),
    config.HAND_REPLAYER_URL,
  )
  return downloadData.url

}

const SplashListItemComponent = (props: SplashListItemProps) => {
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
    winners,
  } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const downloadUrl = useRef('')
  downloadUrl.current = ''
  const userData = winners.length === 1 ? winners[0] : winners.find((item) => item.rank === 1)
  const finalHandTime = transformDateTime(handTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.MMM_D_yyyy_hh_mm_A)

  const onShareButtonPress = async () => {
    if(!downloadUrl.current) {
      const { userNickname, avatarId, activeAvatar, avatarExternalImage } = store.AuthStore

      const referralCode = await store.ReferralStore.fetchReferralCode()
      const handDetailResponse = await store.GamingHistoryStore.getHandHistoryDetail('zoompoker', null, handId)

      const { detailList, summaryList  } = handDetailResponse
      const handData = parseAPIHandHistory({
        splashDropped: true,
        megaSplashDropped: isMegaSplash,
        splashAmount: totalSplashAmount,
        handId: handDetailResponse.handId
      }, detailList, summaryList)
      const handDetails  = transformHandHistory(handData, userNickname, avatarId, activeAvatar, avatarExternalImage)

      downloadUrl.current = await getDownloadUrl(referralCode.referralCode || '', { handDetails, gameNameType:'ring' })
    }

    const referShareMessage = isGlobalList
      ? translate(`splashThePot.referShareGlobalSplashWinnings`)
      : translate(`splashThePot.referShareMySplashWinnings`)

    const message = referShareMessage.replace('__DOWNLOAD_LINK__', downloadUrl.current)
    const eventData = {
      game_type: GameVariants[miniGameTypeId] || null,
      big_blind: bigBlind
    }
    await PokerModalWinnerPopupUtils.share(message, null, TRACK_EVENTS.STP_REPLAYER_CLICKED, eventData)
    trackEventCleverTap(TRACK_EVENTS.STP_REPLAYER_CLICKED, store.AuthStore, {
      action: 'share',
      hand_type: isBiggestSplash ? 'biggest_splash' : 'normal_splash'
    })
  }

  const onReplayHandButtonPress = () => {
    trackEventCleverTap(TRACK_EVENTS.STP_REPLAYER_CLICKED, store.AuthStore, {
      action: 'replay_hand',
      hand_type: isBiggestSplash ? 'biggest_splash' : 'normal_splash'
    })
    const params = {
      handData : {
        gameId: handId,
        splashDropped: true,
        megaSplashDropped: isMegaSplash,
        splashAmount: totalSplashAmount,
        miniGameTypeId: miniGameTypeId
      },
      isAPIHandHistory: true,
      gameName: 'ring'
    }
    navigation.navigate('PokerTableReplayer', params)
  }

  return (
    <CustomView style={[styles.Container, isBiggestSplash && styles.BiggestSplashContainer]}>
      {isBiggestSplash && (
        <CustomView style={styles.BiggestSplashHeadingContainer}>
          <CustomText style={styles.BiggestSplashHeadingText}>Biggest Splash</CustomText>
        </CustomView>
      )}
      <CustomView style={[styles.SplashItemContainer, isBiggestSplash && styles.BiggestSplashItemContainer]}>
        <CustomView style={styles.GameTagAndStakeContainer}>
          <GameTypeBadge gameId={miniGameTypeId} styles={styles} />
          <StakesContainer smallBlind={smallBlind} bigBlind={bigBlind} styles={styles} isBiggestSplash={isBiggestSplash} />
        </CustomView>
        <CustomView>
          <CustomFastText
            style={[styles.DashedText, isBiggestSplash && styles.BiggestSplashDashText]}
            numberOfLines={1}
            ellipsizeMode={'clip'}
          >
            {dashText}
          </CustomFastText>
        </CustomView>
        <CustomView style={styles.SplashInfoContainer}>
          <CustomView style={styles.UserIconAndInfoContainer}>
            <CustomView style={styles.UserIconContainer}>
              <IconAvatar
                icon={getAvatarIcon(parseInt(userData?.avatarImg || '0'), store)}
                showRing={true}
                style={styles.AvatarIcon}
                activeAvatar={userData?.activeAvatar}
                avatarExternalImage={userData?.avatarExternalImage}
              />
            </CustomView>
            <CustomView style={styles.UserInfoContainer}>
              <CustomView style={styles.UserNameAndMoreContainer}>
                <CustomView style={styles.UserNameContainer}>
                  <CustomText
                    style={[styles.UserNameText, isBiggestSplash && styles.BiggestSplashUserNameText]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {userData?.username}
                  </CustomText>
                </CustomView>
                {winners.length > 1 && (
                  <CustomTouchableOpacity
                    hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                    style={styles.MorePlayersContainer}
                    onPress={() => onPressShowDistributionModal(winners)}
                  >
                    <CustomText style={styles.MorePlayerText}>+{`${winners.length - 1}`} more</CustomText>
                  </CustomTouchableOpacity>
                )}
              </CustomView>
              <CustomView style={styles.HandTimeContainer}>
                <CustomText style={[styles.HandTimeText, isBiggestSplash && styles.BiggestSplashHandTimeText]}>{finalHandTime}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomView style={styles.SplashAmtContainer}>
            <CustomView style={styles.AmtContainer}>
              <CustomImage source={getImage('image_games_tournament_entry')} style={styles.RupeeCoinImage} />
              <CustomText
                style={[
                  isMegaSplash ? styles.MegaSplashAmountText : styles.SplashAmountText,
                  isBiggestSplash && styles.BiggestSplashAmountText
                ]}
              >
                {`₹${convertNumberToCommasKLC(totalSplashAmount, false, true, true)}`}
              </CustomText>
            </CustomView>
            <CustomView style={styles.SplashOrMegaSplashContainer}>
              <CustomText style={[isMegaSplash ? styles.MegaSplashText : styles.SplashText, isBiggestSplash && styles.BiggestSplashText]}>
                {isMegaSplash ? 'Mega Splash' : 'Splash'}
              </CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={[styles.ActionsContainer, isBiggestSplash && styles.BiggestSplashActionContainer]}>
          {
            store.AppStaticConfigStore.handReplayerConfig?.sharingEnabled ? (
              <>
                <CustomTouchableOpacity style={styles.ShareContainer} onPress={onShareButtonPress}>
                <CustomView style={styles.ShareIconTextContainer}>
                  <CustomView style={styles.ShareIconContainer}>
                    <Icon name={'icon-share'} color={isBiggestSplash ? colors.palette.greyF2 : colors.palette.blue04} size={14} />
                  </CustomView>
                  <CustomView style={styles.ShareTextContainer}>
                    <CustomText style={[styles.ActionItemText, isBiggestSplash && styles.BiggestSplashActionItemText]}>Share</CustomText>
                  </CustomView>
                </CustomView>
                </CustomTouchableOpacity>
                <CustomView style={[styles.VerticalDash, isBiggestSplash && styles.BiggestSplashVerticalDash]} />
              </>
            ) : null
          }

          <CustomTouchableOpacity style={styles.HandReplayContainer} onPress={onReplayHandButtonPress}>
            <CustomView style={styles.HandReplayIconTextContainer}>
              <CustomView style={styles.HandReplayIconContainer}>
                <CustomView style={styles.PlayButton}>
                  <Icon name="media-play" size={8} color={colors.palette.white} />
                </CustomView>
              </CustomView>
              <CustomView style={styles.HandReplayTextContainer}>
                <CustomText style={[styles.ActionItemText, isBiggestSplash && styles.BiggestSplashActionItemText]}>Replay Hand</CustomText>
              </CustomView>
            </CustomView>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}

export const SplashListItem = memo(SplashListItemComponent)
