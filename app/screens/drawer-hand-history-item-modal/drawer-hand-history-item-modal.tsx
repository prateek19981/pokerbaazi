import React, { FunctionComponent, useEffect } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, OverlapCardHolder, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { DrawerHandHistoryItemModalTopNavigator } from '../../navigation/hand-history-item-modal-navigator'

import { makeStyles } from './drawer-hand-history-item-modal.styles'

interface DrawerHandHistoryItemModalProps {}

export const DrawerHandHistoryItemModal: FunctionComponent<DrawerHandHistoryItemModalProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const { selectedHandIndex, handsHistory } = store.GamingHistoryStore
  const { handId, startDateTime, playerCards, tableCards, tableRitCards, winLoss } = handsHistory.hands[selectedHandIndex]
  const { blinds } = handsHistory
  const [_, bb] = (blinds || '').split("/")

  useEffect(() => {
    store.GamingHistoryStore.getHandHistoryDetail()
  }, [])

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
              <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bb, false, true)})</CustomText>
              <CustomImage source={+winLoss > 0 ? images['image_up_arrow'] : images['image_down_arrow']} style={styles.ArrowIcon}/>
            </View>
            <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
          </View>
        </View>
      </View>
      <DrawerHandHistoryItemModalTopNavigator/>
    </View>
  )
})
