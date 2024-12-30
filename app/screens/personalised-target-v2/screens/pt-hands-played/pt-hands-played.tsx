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

import { makeStyles } from './pt-hands-played.styles.ts'

interface ClaimDetailsProps {
  route: { params: { targetId: number | string } }
}

export const PtHandsPlayed: FunctionComponent<ClaimDetailsProps> = observer((props) => {
  const store = useStores()

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { targetId } = props.route.params || {}

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoadingMore, setLoadingMore] = useState(false)
  const [isVisibleInfoModal, setIsVisibleInfoModal] = useState(false)
  const [list, setList] = useState([])
  const [totalHands, setTotalHands] = useState(0)
  const [totalHandsAvailable, setTotalHandsAvailable] = useState(0)

  useEffect(() => {
    getCoinsLedgerData(false, false)
  }, [])

  const getCoinsLedgerData = async (isRefreshing, isLoadingMore) => {
    const setLoader = isRefreshing ? setRefreshing : isLoadingMore ? setLoadingMore : setLoading
    setLoader(true)
    const result = await store.PersonalisedTargetStoreV2.getPersonalisedTargetGrindDetails(targetId, 'hand')
    setList(result?.handDetails || [])
    setTotalHands(result?.totalHandsPlayed || 0)
    setTotalHandsAvailable(result?.totalHandsAvailable || 0)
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
      <CustomImage resizeMode={'contain'} style={styles.EmptyView} source={getImage('image_hands_icon')} />
      <CustomText style={styles.ErrorDetail}>{'No Hand Balance Available'}</CustomText>
      <CustomText style={styles.ErrorInfo}>{'Play more games to earn hands'}</CustomText>
    </View>
  )

  const renderItem = ({ item }) => (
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
          <CustomImage source={getImage('image_hand_card_sm')} style={styles.GameBlindsIcon} />
          <CustomText style={styles.CoinEarned}>{`${item.handsPlayed} Hands Played`}</CustomText>
        </CustomView>
        <CustomText style={styles.DateText}>{formatDate(item.date, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
      </CustomView>
    </CustomView>
  )

  const listHeader = () => <CustomText style={styles.ListHeader}>{`Total Hands Earned${totalHands ? ': ' + addCommasToNumber(totalHands) : ''}`}</CustomText>
  const listFooter = useRef(() => <View style={styles.ListFooter} />).current
  const listKeyExtractor = useRef((item, index) => `${item.targetName}${index}`).current

  const HeaderRightComponent = (
    <CustomTouchableOpacity onPress={() => setIsVisibleInfoModal(true)}>
      <Icon name={'header-question'} color={colors.palette.white} size={22} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title="Hands Balance" rightComponent={HeaderRightComponent} />
      <CustomView style={styles.Header}>
        <CustomView>
          <CustomText style={styles.TitleText}>{totalHandsAvailable ? addCommasToNumber(totalHandsAvailable) : '-'}</CustomText>
          <CustomText style={styles.SubText}>{'Available Hands Balance'}</CustomText>
        </CustomView>
        <View style={styles.PineAppleBackground}>
          <CustomImage source={getImage('image_hands_circle')} style={styles.PineApple} resizeMode={'contain'} />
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
        title="Hands Played"
        subtitle="Hands Played are currency that can be earned when you complete one round on cash game tables from pre-flop to the river. [Hands will not be counted for OFC Tables]"
        headerImage={getImage('image_hands_icon')}
        isVisible={isVisibleInfoModal}
        onModalHide={() => setIsVisibleInfoModal(false)}
      />
    </View>
  )
})
