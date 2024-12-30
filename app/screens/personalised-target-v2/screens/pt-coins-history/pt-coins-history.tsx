import { getImage } from '@assets'
import {
  CustomFlashList,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  PTGameTypeBadge,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { addCommasToNumber, DATE_FORMAT, formatDate } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { PtListInfoModal } from '../../components/pt-list-info-modal'

import { makeStyles } from './pt-coins-history.styles'
import { useNavigation } from '@react-navigation/native'
import { config } from '@config'
interface PTCoinHistoryProps {
  route: {
    params: {
      targetId: string
    }
  }
}

export const PtCoinsHistory: FunctionComponent<PTCoinHistoryProps> = observer((props) => {
  const store = useStores()

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()

  const { targetId } = props.route.params || {}

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoadingMore, setLoadingMore] = useState(false)
  const [isVisibleInfoModal, setIsVisibleInfoModal] = useState(false)
  const [list, setList] = useState([])
  const [totalCoins, setTotalCoins] = useState(0)
  const [totalCoinsAvailable, setTotalCoinsAvailable] = useState(0)

  useEffect(() => {
    getCoinsLedgerData(false, false)
  }, [])

  const getCoinsLedgerData = async (isRefreshing, isLoadingMore) => {
    const setLoader = isRefreshing ? setRefreshing : isLoadingMore ? setLoadingMore : setLoading
    setLoader(true)
    const result = await store.PersonalisedTargetStoreV2.getPersonalisedTargetGrindDetails(targetId, 'coin')
    setList(result?.coinTransaction || [])
    setTotalCoins(result?.totalCoinsEarned || 0)
    setTotalCoinsAvailable(result?.totalCoinsAvailable || 0)
    setLoader(false)
  }

  const onEndReached = () => {
    getCoinsLedgerData(false, true)
  }

  const onRefresh = useCallback(() => {
    getCoinsLedgerData(true, false)
  }, [])

  const ErrorView = () => (
    <View style={styles.ErrorContainer}>
      <CustomImage resizeMode={'contain'} style={styles.EmptyView} source={getImage('image_pb_coin')} />
      <CustomText style={styles.ErrorDetail}>{'No Coin Balance Available'}</CustomText>
      <CustomText style={styles.ErrorInfo}>{'Play more games to earn coins'}</CustomText>
    </View>
  )

  const renderItem = ({ item, index }) => (
    <CustomView style={styles.CardItem}>
      <CustomView style={styles.CardItemRow}>
        <PTGameTypeBadge gameId={item.minigameTypeId} />
        <CustomView style={styles.RowView}>
          <CustomImage source={getImage('image_blinds_icon')} style={styles.GameBlindsIcon} />
          <CustomText style={styles.GameBlinds}>{item.stakes}</CustomText>
        </CustomView>
      </CustomView>
      <View style={styles.DividerContainer}>
        <View style={styles.DashedDivider} />
      </View>
      <CustomView style={styles.CardItemRow}>
        <CustomView style={styles.RowView}>
          <CustomImage source={getImage('currency')} style={styles.GameBlindsIcon} />
          <CustomText style={styles.CoinEarned}>{`${item.coinsEarned} Coins Earned`}</CustomText>
        </CustomView>
        <CustomText style={styles.DateText}>{formatDate(item.date, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
      </CustomView>
    </CustomView>
  )

  const listHeader = () => <CustomText style={styles.ListHeader}>{`Total Coins Earned${totalCoins ? ': ' + addCommasToNumber(totalCoins) : ''}`}</CustomText>
  const listFooter = useRef(() => <View style={styles.ListFooter} />).current
  const listKeyExtractor = useRef((item, index) => `${item.targetName}${index}`).current

  const HeaderRightComponent = (
    <CustomTouchableOpacity onPress={() => setIsVisibleInfoModal(true)}>
      <Icon name={'header-question'} color={colors.palette.white} size={22} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title="Coins Balance" rightComponent={HeaderRightComponent} />
      <CustomView style={styles.Header}>
        <CustomView>
          <CustomText style={styles.TitleText}>{totalCoinsAvailable ? addCommasToNumber(totalCoinsAvailable) : '-'}</CustomText>
          <CustomText style={styles.SubText}>{'Available Coins Balance'}</CustomText>
          <CustomTouchableOpacity onPress={() => {
            navigation.navigate('BrowserView', { uri: config.LEADERBOARD_COIN_MSITE, showHeader: false })
          }}>
            <CustomText style={styles.WhatAreCoin}>What are coins?</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
        <View style={styles.PineAppleBackground}>
          <CustomImage source={getImage('image_coin_circle')} style={styles.PineApple} resizeMode={'contain'} />
        </View>
      </CustomView>

      <View style={styles.InnerContainer}>
        <CustomFlashList
          keyExtractor={listKeyExtractor}
          data={list}
          renderItem={renderItem}
          // onEndReachedThreshold={0.2}
          onEndReached={onEndReached}
          // isLoading={isLoading && !isRefreshing && !isLoadingMore}
          isLoading={isLoading}
          ListEmptyComponent={ErrorView}
          ListHeaderComponent={list.length ? listHeader : null}
          ListFooterComponent={listFooter}
        />
      </View>
      <PtListInfoModal
        title="Coins"
        subtitle="Coins are currency that can be earned by playing cash games and generating rake. However, convenience fee is not included while calculating the coins."
        headerImage={getImage('image_pb_coin')}
        isVisible={isVisibleInfoModal}
        HeaderIconStyle={styles.ModalIconStyle}
        onModalHide={() => setIsVisibleInfoModal(false)}
      />
    </View>
  )
})
