import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, OverlapCardHolder, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { API_GAME_TYPES, TOURNEY_TYPE } from '@constants'

import { DrawerHandHistoryItemModalTopNavigator } from '../../navigation/hand-history-item-modal-navigator'

import { makeStyles } from './drawer-hand-history-item-modal.styles'

interface DrawerHandHistoryItemModalProps {
  route: {
    params: {
      handData: any
      internalRef: string
    }
  }
}

export const DrawerHandHistoryItemModal = observer((props:DrawerHandHistoryItemModalProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const [isLoading, setLoading] = useState(true)
  const { handData, internalRef } = props?.route?.params || {}
  const sessionData = store.GamingHistoryStore.sessionData[internalRef] || {}

  const { handId, bigBlind, startDateTime, playerCards, tableCards, tableRitCards, winLoss } = handData

  const isWinning = +winLoss > 0
  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getHandHistoryDetail(API_GAME_TYPES[TOURNEY_TYPE[sessionData.tourTypeId]] || sessionData.gameName, handId)
      setLoading(false)
    })()
  }, [handId])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={`Hand ID: ${handId}`}
        leftComponent={
          <CustomTouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name={'header-cross'} size={28} color={colors.palette.white} />
          </CustomTouchableOpacity>
        }
      />
      <View style={styles.ItemContainer}>
        <View style={styles.ItemHeader}>
          <CustomText style={styles.ItemLeftText}>Hand ID: <CustomText style={styles.HandIdText}>{handId}</CustomText></CustomText>
          <View style={styles.TimeContainer}>
            <Icon size={14} name={'watch'} color={colors.inverseBlackWhiteColor} />
            <CustomText style={styles.ItemRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
          </View>
        </View>
        <View style={styles.ItemBody}>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[playerCards]}/>
            <CustomText style={styles.CardInfoDescText}>My Cards</CustomText>
          </View>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[tableCards, tableRitCards]}/>
            <CustomText style={styles.CardInfoDescText}>Board Cards</CustomText>
          </View>
          <View style={styles.TextInfoWrapper}>
            <View style={styles.RowCenter}>
              <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
              <CustomText style={styles.BbInfoText}>{bigBlind ? `(${store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})` : ''}</CustomText>
              <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.ArrowIcon}/>
            </View>
            <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
          </View>
        </View>
      </View>
      <DrawerHandHistoryItemModalTopNavigator handData={handData} sessionData={sessionData} isLoading={isLoading}/>
    </View>
  )
})
