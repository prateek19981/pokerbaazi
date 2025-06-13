import { IPrizeListData, IRankListData, IWinnerListData, TOURNAMENT_PRIZE_TYPE } from '@baazi-games/connector-services'
import React, { JSX, FC, useCallback } from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomShadowedView,
  CustomTouchableOpacity,
  Icon,
  IconHeader,
  ReanimatedCustomImage
} from '@components'
import { convertNumberToCommasKLC, getFormattedPrize, images } from '@utils'
import { colors as defaultColors, useTheme } from '@theme'
import { getImage, getLbRankImage } from '@assets'

import { makeStyles } from './entries-row.styles'
import { useStores } from '@models'

export interface EntriesScreenRowProps {
  item: IRankListData | undefined
  isCurrentUser: boolean
  openCareerProfile: (userId: number, userName: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  userPrize: IPrizeListData | IWinnerListData | undefined
  showTableIcon: boolean
  isBusted: boolean
  isFadeOut: boolean
  bigBlind: number
  showInBB: boolean
  isPSL: boolean
  prizeType: TOURNAMENT_PRIZE_TYPE
  showBubbleRefundModal: () => void
}

export const linearGradientPropsCurrentUser = {
  colors: [defaultColors.palette.blue2F, defaultColors.palette.blue04],
  start: { x: 0, y: 0.5 },
  end: { x: 1, y: 0.5 }
}

interface IMinMaxComponentProps {
  bigBlind: number
  walletAmount: number
  showInBB: boolean
  isCurrentUser: boolean
}

const MinMaxComponent = (props: IMinMaxComponentProps): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { bigBlind = 0, walletAmount = 0, showInBB = false, isCurrentUser = false } = props

  if (showInBB) {
    const chipStackBB = bigBlind && walletAmount >= 0 ? Math.round(Number(walletAmount) / Number(bigBlind)) || 0 : -1
    return (
      <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>
        {chipStackBB >= 0 ? `${chipStackBB}` : '-'}
        {chipStackBB >= 0
          ? <CustomFastText style={[styles.TextPrimary, styles.ChipStackBBLabel, isCurrentUser && styles.LinearGradientText]}>{'BB'}</CustomFastText>
          : ''
        }
      </CustomFastText>
    )
  } else {
    return (
      <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>
        {convertNumberToCommasKLC(walletAmount, false, false, true) || ' - '}
      </CustomFastText>
    )
  }
}

interface IChipStackContainerProps {
  isCurrentUser: boolean
  walletAmount: number
  bigBlind: number
  showInBB: boolean
}

const ChipStackContainer = (props: IChipStackContainerProps): JSX.Element => {
  const { isCurrentUser, walletAmount, bigBlind = 0, showInBB = false } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <>
      <CustomImage source={images.image_games_chip} style={styles.GamesChipIconStyle} />
      <MinMaxComponent walletAmount={walletAmount} isCurrentUser={isCurrentUser} bigBlind={bigBlind} showInBB={showInBB} />
    </>
  )
}

const BustedContainer = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return <CustomFastText style={styles.BustedText}>ELIMINATED</CustomFastText>
}

const DealBadge = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.DealBadgeContainer}>
      <CustomImage source={images.image_deal_icon_lobby} style={styles.DealBadgeImage} resizeMode={'contain'} />
    </View>
  )
}

const BubbleBadge = (props: { showBubbleRefundModal: () => void }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const { showBubbleRefundModal } = props
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity style={styles.BubbleImageContainer} onPress={showBubbleRefundModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
      <ReanimatedCustomImage source={getImage('bubble_icon_protection')} style={styles.BubbleBadge} />
    </CustomTouchableOpacity>
  )
}

const PrizeContainer = (props: { userPrize: IPrizeListData | IWinnerListData | undefined; isCurrentUser: boolean; isPSL: boolean; prizeType: TOURNAMENT_PRIZE_TYPE }): JSX.Element => {
  const { userPrize, isCurrentUser, isPSL, prizeType } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (userPrize?.isPrizeTicket) {
    return (
      <>
        <Icon
          name={'my-tickets'}
          size={16}
          color={isCurrentUser ? defaultColors.palette.white : defaultColors.palette.black}
          style={styles.MoneyIconStyle}
        />
        <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>Ticket</CustomFastText>
      </>
    )
  } else {
    return (
      <>
        {!isPSL ? <CustomImage style={styles.MoneyIconStyle} source={getImage('money_icon_v2')} /> : null}
        <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>{`${getFormattedPrize(
          (+(userPrize?.amount || 0)),
          prizeType,
          false,
          true
        )}`}</CustomFastText>
      </>
    )
  }
}

const FirstItemRowContent = (props: { isCurrentUser: boolean; rank: number }): JSX.Element => {
  const { isCurrentUser, rank } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isPodium = [1, 2, 3].includes(Number(rank))
  const lbRankImage = getLbRankImage(Number(rank))
  return (
    <View style={styles.FistItemRowContent}>
      {isPodium && lbRankImage
        ? (
          <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'} />
        )
        : (
          <CustomFastText style={[styles.TextParagraph, isCurrentUser && styles.LinearGradientText]}>{rank || '-'}</CustomFastText>
        )}
    </View>
  )
}

const SecondItemRowContent = (props: { isCurrentUser: boolean; userName: string; instanceNumber: number; location: string }): JSX.Element => {
  const { isCurrentUser, userName, instanceNumber, location = '' } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.SecondItemRowContent}>
      <View style={styles.NameContainer}>
        <CustomFastText numberOfLines={1} style={[styles.TextParagraph, styles.UsernameText, isCurrentUser && styles.LinearGradientText]}>
          {userName}
        </CustomFastText>
        {instanceNumber > 1
          ? (
            <View style={styles.ReEntryContainer}>
              <CustomFastText style={styles.ReEntryText}>{instanceNumber}</CustomFastText>
            </View>
          )
          : null
        }
      </View>
      {location
        ? (
          <CustomFastText numberOfLines={1} style={[styles.TextParagraph, styles.LocationText, isCurrentUser && styles.LinearGradientLocationText]}>
            {location}
          </CustomFastText>
        )
        : null
      }
    </View>
  )
}

const ThirdItemRowContent = (props: { showTableIcon: boolean; onTablePress: () => void; onRowPress: () => void }): JSX.Element => {
  const { showTableIcon, onTablePress, onRowPress } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity
      hitSlop={styles.ThirdItemRowContentHitSlop}
      onPress={showTableIcon ? onTablePress : onRowPress}
      style={styles.ThirdItemRowContent}
    >
      {showTableIcon
        ? (
          <CustomImageBackground source={images.image_table_link} style={styles.TableImageStyle} contentFit={'contain'}>
            <IconHeader icon={'header-back'} size={20} color={defaultColors.palette.green22} style={styles.IconBack} />
          </CustomImageBackground>
        )
        : null}
    </CustomTouchableOpacity>
  )
}

interface FourthItemRowContentProps {
  userPrize: IPrizeListData | IWinnerListData | undefined
  isBusted: boolean
  isCurrentUser: boolean
  walletAmount: number
  bigBlind: number
  showInBB: boolean
  showBubbleRefundModal: () => void
  isPSL: boolean
  prizeType: TOURNAMENT_PRIZE_TYPE
}

const FourthItemRowContent = (props: FourthItemRowContentProps): JSX.Element => {
  const { userPrize, isBusted, isCurrentUser, walletAmount, bigBlind = 0, showInBB = false, showBubbleRefundModal, isPSL, prizeType } = props
  console.log('userPrize', JSON.stringify(userPrize, null, 2))
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.FourthItemRowContent}>
      {userPrize
        ? (
          <>
            <PrizeContainer userPrize={userPrize} isCurrentUser={isCurrentUser} isPSL={isPSL} prizeType={prizeType} />
            {(userPrize as IWinnerListData)?.isPlayerBubbleProtected && <BubbleBadge showBubbleRefundModal={showBubbleRefundModal} />}
          </>
        )
        : isBusted
          ? <BustedContainer />
          : <ChipStackContainer isCurrentUser={isCurrentUser} walletAmount={walletAmount} bigBlind={bigBlind} showInBB={showInBB} />
      }
    </View>
  )
}

interface IRowContentProps {
  isCurrentUser: boolean
  showTableIcon: boolean
  userPrize: IPrizeListData | IWinnerListData | undefined
  isBusted: boolean
  onTablePress: () => void
  onRowPress: () => void
  walletAmount: number
  rank: number
  userName: string
  location: string
  bigBlind: number
  showInBB: boolean
  instanceNumber: number
  showBubbleRefundModal: () => void
  isPSL: boolean
  prizeType: TOURNAMENT_PRIZE_TYPE
}

const RowContent: FC<IRowContentProps> = (props) => {
  const {
    isCurrentUser,
    showTableIcon,
    userPrize,
    isBusted,
    onTablePress,
    onRowPress,
    walletAmount = 0,
    rank = 0,
    userName = '',
    location = '',
    bigBlind = 0,
    showInBB = false,
    instanceNumber = 0,
    showBubbleRefundModal,
    isPSL,
    prizeType
  } = props
  return (
    <>
      <FirstItemRowContent isCurrentUser={isCurrentUser} rank={rank} />
      <SecondItemRowContent isCurrentUser={isCurrentUser} userName={userName} location={location} instanceNumber={instanceNumber} />
      <FourthItemRowContent
        userPrize={userPrize}
        isBusted={isBusted}
        isCurrentUser={isCurrentUser}
        walletAmount={walletAmount}
        bigBlind={bigBlind}
        showInBB={showInBB}
        showBubbleRefundModal={showBubbleRefundModal}
        isPSL={isPSL}
        prizeType={prizeType}
      />
      {showTableIcon && <ThirdItemRowContent showTableIcon={showTableIcon} onTablePress={onTablePress} onRowPress={onRowPress} />}
    </>
  )
}

export const EntriesRow: FC<EntriesScreenRowProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    item,
    openTableWithUserId,
    openCareerProfile,
    isCurrentUser = false,
    userPrize,
    showTableIcon = false,
    isBusted = false,
    isFadeOut = false,
    bigBlind = 0,
    showInBB = false,
    showBubbleRefundModal,
    prizeType,
    isPSL
  } = props

  const onTablePress = useCallback((): void => {
    openTableWithUserId(item?.userId || 0)
  }, [item?.userId, openTableWithUserId])

  const onRowPress = useCallback((): void => {
    if (item?.userId && item?.userName) {
      openCareerProfile(item.userId, item.userName)
    }
  }, [item?.userId, item?.userName, openCareerProfile])

  return (
    <CustomTouchableOpacity onLongPress={showTableIcon ? onTablePress : onRowPress} onPress={onRowPress}>
      <CustomShadowedView style={[styles.CardContainer, isFadeOut && styles.CardContainerFadeout]}>
        {isCurrentUser
          ? (
            <LinearGradient
              colors={linearGradientPropsCurrentUser.colors}
              start={linearGradientPropsCurrentUser.start}
              end={linearGradientPropsCurrentUser.end}
              style={styles.LinearGradientContainer}
            />
          )
          : null}

        {!showTableIcon
          ? (
            <View style={styles.BadgeOuter}>
              <View style={[styles.Badge, !userPrize && isBusted && styles.BustedBadge]} />
            </View>
          )
          : null}

        <RowContent
          isCurrentUser={isCurrentUser}
          showTableIcon={showTableIcon}
          userPrize={userPrize}
          isBusted={isBusted}
          onTablePress={onTablePress}
          onRowPress={onRowPress}
          walletAmount={item?.walletAmount || 0}
          rank={item?.rank || 0}
          instanceNumber={item?.instanceNumber || 0}
          userName={item?.userName || ''}
          location={item?.location || ''}
          bigBlind={bigBlind}
          showInBB={showInBB}
          showBubbleRefundModal={showBubbleRefundModal}
          isPSL={isPSL}
          prizeType={prizeType}
        />
        {(userPrize as IWinnerListData)?.dealDone && <DealBadge />}
      </CustomShadowedView>
    </CustomTouchableOpacity>
  )
}
