import React, { FunctionComponent, useEffect } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity, OverlapCardHolder, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { commonStyles, Icon, useTheme } from '@theme'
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
  const [sb, bb] = (blinds || '').split("/")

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
          <Text style={styles.ItemLeftText}>Hand ID: <Text style={styles.HandIdText}>{handId}</Text></Text>
          <View style={styles.TimeContainer}>
            <Icon size={14} name={'watch'} color={colors.inverseBlackWhiteColor} />
            <Text style={styles.ItemRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</Text>
          </View>
        </View>
        <View style={styles.ItemBody}>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[playerCards]}/>
            <Text style={styles.CardInfoDescText}>My Cards</Text>
          </View>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[tableCards, tableRitCards]}/>
            <Text style={styles.CardInfoDescText}>Board Cards</Text>
          </View>
          <View style={styles.TextInfoWrapper}>
            <View style={styles.RowCenter}>
              <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
              <Text style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bb, false, true)})</Text>
              <CustomImage source={+winLoss > 0 ? images['image_up_arrow'] : images['image_down_arrow']} style={styles.ArrowIcon}/>
            </View>
            <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
          </View>
        </View>
      </View>
      <DrawerHandHistoryItemModalTopNavigator/>
    </View>
  )
})
