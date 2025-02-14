import { useNavigation } from '@react-navigation/native'
import React, { useMemo } from 'react'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'

import { makeStyles } from './pt-claimed-reward-item.styles'
import { useTheme } from '@theme'
import { getImage } from '@assets'
import { PersonalisedTargetService } from '@services'
import { StoreRef, useStores } from '@models'
import { PT_MODAL_TYPES, SnackbarStatus, ToasterPriority } from '@constants'

type PersonalisedTargetSummaryActiveTargetProps = {
  targetData?: ActiveTargetDataType
  openAllTicketsModal?: FunctionType
}

export const PTClaimedRewardItem = (props: PersonalisedTargetSummaryActiveTargetProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()

  const { targetData } = props
  const {
    prizes = [],
    claimCount
  } = targetData || {}

  const { cashback, tickets } = useMemo(() => PersonalisedTargetService.getPrizesForTargets(prizes), [prizes.length])

  const openAllTicketsModal = () => {
    StoreRef.store?.PersonalisedTargetStoreV2.openPtModal(PT_MODAL_TYPES.ALL_TICKETS, tickets)
  }

  const onClickTournament = (tourney) => {
    const diffInTime = new Date(tourney?.tournamentDetails?.endDate).getTime() - new Date().getTime()
    if (tourney?.endDate && diffInTime >= 0) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          tourneyShortName: tourney.tourneyShortName,
          lobbyId: tourney.lobbyId,
          buyIn: tourney.buyIn,
          tourneyCoinType: tourney.tourneyCoinType,
          lobbyName: tourney.lobbyName,
          isNGE: tourney.isNGE,
          status: tourney.status
        }
      })
    } else {
      store.ToasterStore.showSnackbar(
        { status: SnackbarStatus.ERROR, error: 'This tournament no longer exists.' },
        { translate: false, priority: ToasterPriority.HIGH }
      )
    }
  }
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomView style={styles.TopItemContainer}>
        <CustomView style={styles.RowCenter}>
          <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
          <CustomText style={styles.CashbackText}>
            <CustomText style={styles.CashbackValue}>{'₹'}{cashback}</CustomText>
            {' Cashback'}
          </CustomText>
          <CustomView style={styles.Flex1} />
        </CustomView>
        {tickets.length > 0 && <CustomView style={styles.TicketContainer}>
          <CustomImage style={styles.TicketsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
          <CustomTouchableOpacity disabled={tickets.length !== 1} hitSlop={hitSlop} onPress={() => onClickTournament(tickets[0])}>
            <CustomText numberOfLines={1} style={[styles.CashbackText, tickets.length === 1 && styles.TextDecoration]}>{tickets[0].tournamentName}</CustomText>
          </CustomTouchableOpacity>
          {tickets.length > 1 && <CustomTouchableOpacity style={styles.MoreButton} onPress={openAllTicketsModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <CustomText style={styles.MoreCountText}>{`+${tickets.length - 1} `}</CustomText>
            <CustomText style={styles.MoreText}>{'more'}</CustomText>
          </CustomTouchableOpacity>}
        </CustomView>}
        {claimCount > 1 && <>
          <CustomView style={styles.DividerContainer}>
            <CustomView style={styles.DashedDivider} />
          </CustomView>
          <CustomView style={styles.RowCenter}>
            <CustomText style={styles.ClaimCountText}>{`${claimCount}x Claimed`}</CustomText>
          </CustomView>
        </>}
      </CustomView>
    </CustomView>
  )
}
