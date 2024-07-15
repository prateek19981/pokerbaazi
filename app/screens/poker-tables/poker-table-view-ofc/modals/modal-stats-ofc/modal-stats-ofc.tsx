import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomFastText, CustomImage, GenericErrorLottie, SwipeModal } from '@components'
import { FlatList, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { styles } from './modal-stats-ofc.styles'
import { PokerGameUtils } from '../../../poker-table-main/utils'
import { InitialStatsData, ModalStatsOFCProps, ModalStatsOFCRef, StatsDataRef } from './modal-stats-ofc.props'

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const HeaderContainer = ({ userTotalCount }) => {
  return (
    <View style={styles.HeaderContainer}>
      {(userTotalCount && userTotalCount > 0)
        ? <View style={styles.PlayerCountContainer}>
            <CustomImage style={styles.Icon} source={images['image_open_table_white']} contentFit={'contain'}/>
            <CustomFastText style={styles.PlayerCountText}>{userTotalCount}</CustomFastText>
          </View>
        : null
      }
    </View>
  )
}

const ListHeader = memo(() => {
  return (
    <View style={[styles.ListHeaderContainer, styles.PV8]}>
      <CustomFastText numberOfLines={1} style={styles.ListHeaderTextLeft}>
        {translate('pokerTable.player')}
      </CustomFastText>
      <CustomFastText numberOfLines={1} style={styles.ListHeaderTextRight}>
        {/* TODO: Don't show buy-in in OFC, add number of hands here instead once server sends it */}
        {/* {translate('pokerTable.buyIn')} */}
      </CustomFastText>
      <CustomFastText numberOfLines={1} style={styles.ListHeaderTextRight}>
        {translate('pokerTable.winnings')}
      </CustomFastText>
    </View>
  )
})

const ITEM_HEIGHT = 40

const ModalStatsOFCComponent = forwardRef((props: ModalStatsOFCProps, ref: Ref<ModalStatsOFCRef>) => {
  const store = useStores()

  const [isVisible, setIsVisible] = useState(false)
  const [data, setData] = useState<StatsDataRef>(InitialStatsData)

  const ofcGameStatsModalRef = useRef(null)
  const isModalOpen = useRef(false)
  const statsData = useRef<StatsDataRef>(null)

  const username = store.AuthStore.userNickname

  const sortedProfitList = data?.userProfitLossList?.sort((a, b) => {
    const multipleUsernameString = `${username.toLowerCase()}(`
    if (
      (String(a.username).toLowerCase() === String(username).toLowerCase()) ||
      String(a.username).toLowerCase().indexOf(multipleUsernameString) >= 0
    ) {
      return -1
    } else if (
      (String(b.username).toLowerCase() === String(username).toLowerCase()) ||
      String(b.username).toLowerCase().indexOf(multipleUsernameString) >= 0
    ) {
      return 1
    }
    return (b.profit - a.profit)
  })

  const putData = useRef(() => {
    if (isModalOpen.current && statsData.current) {
      setData(statsData.current)
    }
  }).current

  const getData = useRef(async () => {
    const table = store.PokerTables.activeTable
    if (table?.connected) {
      const { userProfitLossList, userTotalCount = 0 } = await table.c.getOFCProfitLossDetails()

      const roomId = table?.roomId || 0

      statsData.current = {
        userTotalCount: userTotalCount || userProfitLossList?.length || -1,
        userProfitLossList,
        roomId,
        loaded: true,
      }
    }
    putData()
  }).current

  const show = useRef(() => {
    setIsVisible(true)
    getData()
  }).current

  const hide = useRef(() => {
    ofcGameStatsModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setData(InitialStatsData)
    isModalOpen.current = false
    statsData.current = null
  }).current

  const onModalShow = useRef(async () => {
    isModalOpen.current = true
    putData()
  }).current

  const renderListItem = ({ item }) => {
    const multipleUsernameString = `${username.toLowerCase()}(`
    const isSelf =
      String(item.username).toLowerCase() === String(username).toLowerCase() ||
      String(item.username).toLowerCase().indexOf(multipleUsernameString) >= 0
    const isProfit = item.profit > 0

    return (
      <View style={styles.ContentListItem}>
        <CustomFastText numberOfLines={1} style={[styles.ContentListItemText, isSelf && styles.ContentTextForMe]} ellipsizeMode={'tail'}>
          {item.username}{item?.playerCount > 1 ? `(${item.playerCount})` : ''}
        </CustomFastText>
        <CustomFastText numberOfLines={1} style={[styles.ContentListCenterItemText, isSelf && styles.ContentTextForMe]}>
          {/* TODO: Don't show buy-in in OFC, add number of hands here instead once server sends it */}
          {/* {PokerGameUtils.getFormattedGameBalance(item.buyIn, 1, false)} */}
        </CustomFastText>
        <CustomFastText
          numberOfLines={1}
          style={[
            styles.ContentListRightItemText,
            isSelf ? styles.ContentTextForMe : !isProfit && styles.ContentListRightItemTextRed,
          ]}
        >
          {isProfit ? '+' : ''}
          {PokerGameUtils.getFormattedGameBalance(item.profit, 1, false)}
        </CustomFastText>
      </View>
    )
  }

  const FooterComponent = () => {
    return !data.userProfitLossList?.length ? null : (
      <CustomFastText style={styles.HelperText}>
        {translate('pokerTable.statsOnlyForCurrentSeatedPlayers')}
      </CustomFastText>
    )
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={ofcGameStatsModalRef}
      tag={'OFCModalStats'}
      onBackdropPress={hide}
      isVisible={true}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
      modalStyle={styles.Modal}
      renderContent={true}
      onModalHide={onModalHide}
      onModalShow={onModalShow}
    >
      {!data.loaded
        ? <Loader />
        : (
          <View style={styles.StatsContainer}>
            <View style={styles.GameResultContainer}>
              <HeaderContainer userTotalCount={data.userTotalCount}/>
              <ListHeader />
              <View style={styles.StatsContainer}>
                <FlatList
                  style={styles.FlatList}
                  data={sortedProfitList}
                  renderItem={renderListItem}
                  keyExtractor={(item, index) => `${item.username}-${index}`}
                  getItemLayout={getItemLayout}
                  ListEmptyComponent={
                    <GenericErrorLottie
                      detail={translate(`emptyStateMessages.noGameResultsAvailable`)}
                      isLottie={false}
                      isImage={false}
                    />
                  }
                  ListFooterComponent={FooterComponent}
                  ItemSeparatorComponent={() => <View style={styles.FlatListSeparator} />}
                />
              </View>
            </View>
          </View>
          )
      }
    </SwipeModal>
  )
})

export const ModalStatsOFC = memo(ModalStatsOFCComponent)
