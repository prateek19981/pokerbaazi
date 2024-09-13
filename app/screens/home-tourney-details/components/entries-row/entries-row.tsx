import React, { FC } from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomShadowedView,
  CustomTouchableOpacity,
  Icon,
  IconHeader
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors, useTheme } from '@theme'
import { getLbRankImage } from '@assets'

import { makeStyles } from './entries-row.styles'

export interface EntriesScreenRowProps {
  item: {
    userId: number
    rank: number
    userName: string
    walletAmount: number
    status: number
    tableId?: number
  }
  isCurrentUser: boolean
  openCareerProfile: (userId: string | number, userName: string) => void
  openTable: FunctionType
  userPrize: any
  showTableIcon: boolean
  isBusted: boolean
  isFadeOut: boolean
  bigBlind: number
  showInBB: boolean
}

export const linearGradientPropsCurrentUser = {
  colors: [colors.palette.blue2F, colors.palette.blue04],
  start: { x: 0, y: 0.5 },
  end: { x: 1, y: 0.5 }
}

interface IMinMaxComponentProps {
  bigBlind: number
  walletAmount: number
  showInBB: boolean
  isCurrentUser: boolean
}

const MinMaxComponent = (props: IMinMaxComponentProps) => {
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
  styles: any
  isCurrentUser: boolean
  walletAmount: number
  bigBlind: number
  showInBB: boolean
}

const ChipStackContainer = (props: IChipStackContainerProps) => {
  const { styles, isCurrentUser, walletAmount, bigBlind = 0, showInBB = false } = props

  return (
    <>
      <CustomImage source={images.image_games_chip} style={styles.GamesChipIconStyle} />
      <MinMaxComponent walletAmount={walletAmount} isCurrentUser={isCurrentUser} bigBlind={bigBlind} showInBB={showInBB} />
    </>
  )
}

const BustedContainer = (props: any) => {
  const { styles } = props
  return <CustomFastText style={styles.BustedText}>ELIMINATED</CustomFastText>
}

const PrizeContainer = (props: any) => {
  const { styles, userPrize, isCurrentUser } = props

  if (userPrize?.isPrizeTicket) {
    return (
      <>
        <Icon
          name={'my-tickets'}
          size={16}
          color={isCurrentUser ? colors.palette.white : colors.palette.black}
          style={styles.MoneyIconStyle}
        />
        <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>Ticket</CustomFastText>
      </>
    )
  } else {
    return (
      <>
        <CustomImage style={styles.MoneyIconStyle} source={images.image_games_tournament_entry} />
        <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>{`${convertNumberToCommasKLC(
          +userPrize.amount,
          true,
          false,
          true
        )}`}</CustomFastText>
      </>
    )
  }
}

const FirstItemRowContent = (props: any) => {
  const { styles, isCurrentUser, rank } = props
  const isPodium = [1, 2, 3].includes(Number(rank))
  const lbRankImage = getLbRankImage(Number(rank))
  return (
    <View style={styles.FistItemRowContent}>
      {isPodium && lbRankImage
        ? (
          <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'}/>
        )
        : (
          <CustomFastText style={[styles.TextParagraph, isCurrentUser && styles.LinearGradientText]}>{rank || '-'}</CustomFastText>
        )}
    </View>
  )
}

const SecondItemRowContent = (props: any) => {
  const { styles, isCurrentUser, rank, userName } = props
  return (
    <View style={styles.SecondItemRowContent}>
      <CustomFastText numberOfLines={1} style={[styles.TextParagraph, isCurrentUser && styles.LinearGradientText]}>
        {userName || `${'User'} ${rank || '-'}`}{' '}
      </CustomFastText>
    </View>
  )
}

const ThirdItemRowContent = (props: any) => {
  const { styles, showTableIcon, onTablePress, onRowPress } = props
  return (
    <CustomTouchableOpacity
      hitSlop={styles.ThirdItemRowContentHitSlop}
      onPress={showTableIcon ? onTablePress : onRowPress}
      style={styles.ThirdItemRowContent}
    >
      {showTableIcon
        ? (
          <CustomImageBackground source={images.image_table_link} style={styles.TableImageStyle} contentFit={'contain'}>
            <IconHeader onPress={undefined} icon={'header-back'} size={20} color={colors.palette.green22} style={styles.IconBack} />
          </CustomImageBackground>
        )
        : null}
    </CustomTouchableOpacity>
  )
}

const FourthItemRowContent = (props: any) => {
  const { styles, userPrize, isBusted, isCurrentUser, walletAmount, bigBlind = 0, showInBB = false } = props
  return (
    <View style={[styles.FourthItemRowContent, !userPrize && isBusted && styles.FourthItemRowContentMoreWidth]}>
      {userPrize
        ? (
          <PrizeContainer userPrize={userPrize} isCurrentUser={isCurrentUser} styles={styles} />
        )
        : isBusted
          ? (
            <BustedContainer styles={styles} />
          )
          : (
            <ChipStackContainer styles={styles} isCurrentUser={isCurrentUser} walletAmount={walletAmount} bigBlind={bigBlind} showInBB={showInBB} />
          )}
    </View>
  )
}

interface IRowContentProps {
  isCurrentUser: boolean
  showTableIcon: boolean
  userPrize: string | number
  isBusted: boolean
  onTablePress: () => void
  onRowPress: () => void
  walletAmount: string | number
  rank: string | number
  userName: string
  bigBlind: number
  showInBB: boolean
}

const RowContent: FC<IRowContentProps> = (props) => {
  const {
    isCurrentUser,
    showTableIcon,
    userPrize,
    isBusted,
    onTablePress,
    onRowPress,
    walletAmount,
    rank,
    userName,
    bigBlind = 0,
    showInBB = false
  } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <>
      <FirstItemRowContent styles={styles} isCurrentUser={isCurrentUser} rank={rank} />
      <SecondItemRowContent styles={styles} isCurrentUser={isCurrentUser} rank={rank} userName={userName} />
      {showTableIcon && <ThirdItemRowContent styles={styles} showTableIcon={showTableIcon} onTablePress={onTablePress} onRowPress={onRowPress} />}
      <FourthItemRowContent
        styles={styles}
        userPrize={userPrize}
        isBusted={isBusted}
        isCurrentUser={isCurrentUser}
        walletAmount={walletAmount}
        bigBlind={bigBlind}
        showInBB={showInBB}
      />
    </>
  )
}

export const EntriesRow: FC<EntriesScreenRowProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    item,
    openTable,
    openCareerProfile,
    isCurrentUser = false,
    userPrize,
    showTableIcon = false,
    isBusted = false,
    isFadeOut = false,
    bigBlind = 0,
    showInBB = false
  } = props

  const onTablePress = (): void => {
    openTable(item.tableId)
  }

  const onRowPress = (): void => {
    openCareerProfile(item.userId, item.userName)
  }

  return (
    <CustomTouchableOpacity onLongPress={showTableIcon ? onTablePress : onRowPress} onPress={onRowPress}>
      <CustomShadowedView
        style={[styles.CardContainer, isFadeOut && styles.CardContainerFadeout, isCurrentUser && styles.ListFooterContainer]}
      >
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
        <RowContent
          styles={styles}
          isCurrentUser={isCurrentUser}
          showTableIcon={showTableIcon}
          userPrize={userPrize}
          isBusted={isBusted}
          onTablePress={onTablePress}
          onRowPress={onRowPress}
          walletAmount={item.walletAmount || 0}
          rank={item.rank || ''}
          userName={item.userName || ''}
          bigBlind={bigBlind}
          showInBB={showInBB}
        />
        {!showTableIcon ? <View style={[styles.Badge, !userPrize && isBusted && styles.BustedBadge]} /> : null}
      </CustomShadowedView>
    </CustomTouchableOpacity>
  )
}
