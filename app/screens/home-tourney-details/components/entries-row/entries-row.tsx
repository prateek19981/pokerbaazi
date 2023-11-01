import React, { useRef } from 'react'
import { View } from 'react-native'

import {
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomText,
  IconHeader,
  Icon,
  CustomTouchableOpacity,
  CustomShadowedView,
} from '@components'
import { convertNumberToCommasKLC, CustomSvg, fixedToDecimal, images } from '@utils'
import { colors, useTheme } from '@theme'
import { ITEM_HEIGHT, makeStyles } from './entries-row.styles'
import { ITEM_WIDTH } from '../prize/prize.styles'
import EntryIcon from '../../../../components/common-assets/tournament-entry-icon.svg'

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
        <EntryIcon width={16} height={16} style={styles.MoneyIconStyle} />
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
    <CustomPressable hitSlop={styles.ThirdItemRowContentHitSlop}
      onPress={showTableIcon ? onTablePress : onRowPress}
      animated={true}
      style={styles.ThirdItemRowContent}>
      {
        showTableIcon
          ? <CustomImageBackground source={images['image_table_link']} style={styles.TableImageStyle} >
              <IconHeader onPress={null} icon={'header-back'} size={20} color={colors.palette.green22} style={styles.IconBack} />
            </CustomImageBackground>
          : null
      }
    </CustomPressable>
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

  if (isCurrentUser) {
    return (
      <CustomPressable
        animated={true}
        cardView={true}
        style={styles.ListFooterContainer}
        onLongPress={showTableIcon ? onTablePress : onRowPress}
        onPress={onRowPress}
      >
        <CustomSvg.Svg height={ITEM_HEIGHT} width={ITEM_WIDTH}>
          <CustomSvg.Defs>
            <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <CustomSvg.Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
              <CustomSvg.Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
            </CustomSvg.LinearGradient>
          </CustomSvg.Defs>
           <CustomSvg.Rect rx={12} ry={12} x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        </CustomSvg.Svg>
        <View style={styles.LinearGradientContainer}>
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
        </View>
      </CustomPressable>
    )
  }

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity
        style={[styles.CardContainer, isFadeOut && styles.CardContainerFadeout]}
        onLongPress={showTableIcon ? onTablePress : onRowPress}
        onPress={onRowPress}
      >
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
