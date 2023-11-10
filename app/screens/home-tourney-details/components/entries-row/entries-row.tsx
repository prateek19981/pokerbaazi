import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomShadowedView, CustomText, CustomTouchableOpacity, Icon, IconHeader } from '@components'
import { convertNumberToCommasKLC, fixedToDecimal, images } from '@utils'
import { colors, useTheme } from '@theme'
import { makeStyles } from './entries-row.styles'
import LinearGradient from 'react-native-linear-gradient'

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
  openCareerProfile: FunctionType
  openTable: FunctionType
  userPrize: any
  showTableIcon: boolean
  isBusted: boolean
  isFadeOut: boolean
}

export const linearGradientPropsCurrentUser = {
  colors: [colors.palette.blue2F, colors.palette.blue04],
  start: { x: 0, y: 0.5 },
  end: { x: 1, y: 0.5 },
}

const ChipStackContainer = (props: any) => {
  const { styles, isCurrentUser, walletAmount } = props
  return (
    <>
      <CustomImage source={images['image_games_chip']} style={styles.GamesChipIconStyle} />
      <CustomText style={[styles.TextPrimaryBlack, isCurrentUser && styles.LinearGradientText]}>
        {convertNumberToCommasKLC(walletAmount, false, false, true) || ' - '}
      </CustomText>
    </>
  )
}

const BustedContainer = (props: any) => {
  const { styles } = props
  return <CustomText style={styles.BustedText}>ELIMINATED</CustomText>
}

const PrizeContainer = (props: any) => {

  const { styles, userPrize, isCurrentUser } = props

  if (userPrize?.isPrizeTicket) {
    return (
      <>
        <Icon name={'my-tickets'}
          size={16}
          color={isCurrentUser ? colors.palette.white : colors.palette.black}
          style={styles.MoneyIconStyle} />
        <CustomText style={[styles.TextPrimaryBlack, isCurrentUser && styles.LinearGradientText]}>Ticket</CustomText>
      </>
    )
  } else {
    return (
      <>
        <CustomImage width={16} height={16} style={styles.MoneyIconStyle} source={images.image_games_chip} />
        <CustomText style={[styles.TextPrimaryBlack, isCurrentUser && styles.LinearGradientText]}>{`${convertNumberToCommasKLC(
          +userPrize.amount,
          true,
          false,
          true,
        )}`}</CustomText>
        <CustomText style={[styles.TextPrimaryPercent, isCurrentUser && styles.LinearGradientText]}>{`(${fixedToDecimal(userPrize.winPercent, 3, true, false)}%)`}</CustomText>
      </>
    )
  }
}

const FirstItemRowContent = (props: any) => {
  const { styles, isCurrentUser, rank } = props
  return (
    <View style={styles.FistItemRowContent}>
      <CustomText style={[styles.TextParagraph, isCurrentUser && styles.LinearGradientText]}>{rank || '-'}</CustomText>
    </View>
  )
}

const SecondItemRowContent = (props: any) => {
  const { styles, isCurrentUser, rank, userName } = props
  return (
    <View style={styles.SecondItemRowContent}>
      <CustomText numberOfLines={1}
        style={[styles.TextPrimary, isCurrentUser && styles.LinearGradientText]}>{userName || `${'User'} ${rank || '-'}`} </CustomText>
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
      {
        showTableIcon
          ? <CustomImageBackground source={images['image_table_link']} style={styles.TableImageStyle} >
              <IconHeader onPress={null} icon={'header-back'} size={20} color={colors.palette.green22} style={styles.IconBack} />
            </CustomImageBackground>
          : null
      }
    </CustomTouchableOpacity>
  )
}

const FourthItemRowContent = (props: any) => {
  const { styles, userPrize, isBusted, isCurrentUser, walletAmount, showTableIcon } = props
  return (
    <View style={[
      styles.FourthItemRowContent,
      !showTableIcon && styles.FourthItemRowContentMoreWidth,
    ]}>
      {
        userPrize
          ? <PrizeContainer userPrize={userPrize} isCurrentUser={isCurrentUser} styles={styles}/>
          : isBusted ? <BustedContainer styles={styles} /> : <ChipStackContainer styles={styles} isCurrentUser={isCurrentUser} walletAmount={walletAmount} />
      }
    </View>
  )
}

const RowContent = (props: any) => {
  const { styles, isCurrentUser, showTableIcon, userPrize, isBusted, onTablePress, onRowPress, walletAmount, rank, userName } = props
  return (
    <>
      <FirstItemRowContent styles={styles} isCurrentUser={isCurrentUser} rank={rank} />
      <SecondItemRowContent styles={styles} isCurrentUser={isCurrentUser} rank={rank} userName={userName} />
      {showTableIcon ? <ThirdItemRowContent styles={styles} showTableIcon={showTableIcon} onTablePress={onTablePress} onRowPress={onRowPress} /> : null}
      <FourthItemRowContent styles={styles} userPrize={userPrize} isBusted={isBusted} isCurrentUser={isCurrentUser} walletAmount={walletAmount} showTableIcon={showTableIcon} />
    </>
  )
}

export const EntriesRow: React.FunctionComponent<EntriesScreenRowProps> = (props: EntriesScreenRowProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, openTable, openCareerProfile, isCurrentUser = false, userPrize, showTableIcon = false, isBusted = false, isFadeOut = false } = props

  const onTablePress = () => {
    openTable(item.tableId)
  }

  const onRowPress = () => {
    openCareerProfile(item.userId, item.userName)
  }

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity
        style={[styles.CardContainer, isFadeOut && styles.CardContainerFadeout, isCurrentUser && styles.ListFooterContainer]}
        onLongPress={showTableIcon ? onTablePress : onRowPress}
        onPress={onRowPress}
      >
        {isCurrentUser
          ? <LinearGradient
              colors={linearGradientPropsCurrentUser.colors}
              start={linearGradientPropsCurrentUser.start}
              end={linearGradientPropsCurrentUser.end}
              style={styles.LinearGradientContainer}
            />
          : null
        }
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
        />
        {!showTableIcon ? <View style={[styles.Badge, (!userPrize && isBusted) && styles.BustedBadge]} /> : null}
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}
