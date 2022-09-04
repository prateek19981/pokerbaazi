import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomText, CustomTouchableOpacity, GenericErrorLottie, LoadProgress } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { translate } from '@translate'
import { TRANSACTION_FILTERS, TRANSACTION_ITEM_HEIGHT, TRANSACTION_LIMIT, TRANS_INITIAL_PAGE_NUM } from '@constants'

import InviteBanner from '../invite-banner/invite-banner'
import { ReferralTopNavigator } from '../../../navigation/lobby-more-refer-a-friend-navigator'
import FilterButtons from '../components/filter-buttons/filter-buttons'
import NotEligibleForInvite from '../components/not-eligible-for-invite/not-eligible-for-invite'

import { TransactionsProps } from './transaction-raf.props'
import { makeStyles } from './transaction-raf.styles'

const Transactions: React.FunctionComponent<TransactionsProps> = observer((props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isLoading, setIsLoading] = useState(true)
  const [pageRefresh, setPageRefresh] = useState(false)
  const [pageNum, setPageNum] = useState(TRANS_INITIAL_PAGE_NUM)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const {
    fetchReferralTransaction,
    referralTransaction,
    totalRecords,
    transactionSelectedFilter,
    updateTransactionSelectedFilter,
  } = store.ReferralStore
  const headerComponentData = [
    { section: 'topBanner' },
    { section: 'tabs' },
    { section: 'loader' },
    { section: 'emptyList' },
  ]
  const data = [...headerComponentData, ...referralTransaction]
  const { referralCode } = store.ReferralStore
  const { onPressCommissionIcon, onPressRCBIcon, tabChange, activeTab, setActiveTab } = props

  /**
   * Will show error for given key thrown by API call
   * */

  const setPageToInitialNum = () => {
    if (pageNum !== TRANS_INITIAL_PAGE_NUM) {
      setPageNum(TRANS_INITIAL_PAGE_NUM)
    }
  }

  useEffect(() => {
    if (activeTab === 'Transactions') {
      setPageToInitialNum()
      ;(async () => {
        setIsLoading(true)
        await fetchReferralTransaction(
          translate(`inviteAndEarn.transactions.screenId`),
          transactionSelectedFilter?.key,
          TRANS_INITIAL_PAGE_NUM,
        )
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (isLoading) return
    if (pageRefresh) {
      setPageToInitialNum()
      updateTransactionSelectedFilter({})
      ;(async () => {
        await fetchReferralTransaction(
          translate(`inviteAndEarn.transactions.screenId`),
          transactionSelectedFilter?.key,
          TRANS_INITIAL_PAGE_NUM,
        )
        setPageRefresh(false)
      })()
    }
  }, [pageRefresh])

  const onRefresh = useCallback(() => {
    setPageRefresh(true)
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || totalRecords < TRANSACTION_LIMIT * (pageNum + 1)) return
    setIsRefreshingFromBottom(true)
    await fetchReferralTransaction(
      translate(`inviteAndEarn.transactions.screenId`),
      transactionSelectedFilter?.key,
      pageNum + 1,
    )
    setIsRefreshingFromBottom(false)
    setPageNum(pageNum + 1)
  }

  const listFooterComponent = () =>
    isRefreshingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.blue04}
        size="large"
      />
    ) : (referralTransaction?.length
      ? <View style={styles.BlankView}/> : null)

  const renderButton = (title, onPress) => {
    return (
      <View style={styles.CoinTypeButton}>
        <CustomText style={styles.RightText}>{title} </CustomText>
        <CustomTouchableOpacity onPress={onPress}>
          <Icon name="info-icon-big" color={colors.palette.blue67} size={10} />
        </CustomTouchableOpacity>
      </View>
    )
  }

  const ListItem = useCallback(({ item }) => {
    return (
      <View style={styles.TransactionContainer}>
        <CardView style={styles.CardContainer}>
          <View style={styles.TextContainer}>
            <CustomText style={styles.LeftText}>{item.referralName}</CustomText>
          </View>
          <View style={styles.CardContent}>
            <View style={styles.Flex}>
              <CustomText style={styles.LeftText}>{item.bonusType}</CustomText>
              <CustomText style={styles.RightText}>{formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY_HH_mm_ss)}</CustomText>
            </View>

            <View style={styles.CashBalanceValue}>
              <CustomText style={styles.BalanceText}>
                {'\u20B9'} {item.bonusAmount}
              </CustomText>
              {item.coinType === 'RCB'
                ? renderButton('RCB', onPressRCBIcon)
                : renderButton('Commission Balance', onPressCommissionIcon)}
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [])

  const EmptyListComponent = () =>
    !isLoading && data.length === headerComponentData.length ? (
      <View style={styles.MV10}>
        <GenericErrorLottie
          title={translate(`emptyStateMessages.noInviteTransactionHeading`)}
          detail={translate(`emptyStateMessages.noInviteTransaction`)}
          lottieSource={images['image_no_private_tables']}
          isLottie={false}
          isImage={true}
          actionText={translate(`emptyStateMessages.inviteFriendsActionText`)}
          onPress={() => {
            tabChange('ReferAndEarn')
          }}
        />
      </View>
    ) : null

  const handleFilterSelect = (checked, index) => {
    setPageNum(TRANS_INITIAL_PAGE_NUM)
    if (!checked) {
      const filter = TRANSACTION_FILTERS[index]
      updateTransactionSelectedFilter(filter)
      fetchReferralTransaction(translate(`inviteAndEarn.transactions.screenId`), filter?.key, TRANS_INITIAL_PAGE_NUM)
    } else {
      updateTransactionSelectedFilter({})
      fetchReferralTransaction(translate(`inviteAndEarn.transactions.screenId`), '', TRANS_INITIAL_PAGE_NUM)
    }
  }

  const getFilters = () => {
    return TRANSACTION_FILTERS.map((filter) => filter.label)
  }

  const renderItem = ({ item }) => {
    if (item.section === 'topBanner') {
      return <InviteBanner />
    } else if (item.section === 'tabs') {
      return <View><ReferralTopNavigator {...props} setActiveTab={(tab) => setActiveTab(tab)} activeTab={activeTab} />{referralTransaction.length ? (
        <View style={styles.FilterContainer}>
          <FilterButtons
            filters={getFilters()}
            onPress={handleFilterSelect}
            filterApplied={transactionSelectedFilter}
          />
        </View>
      ) : null}</View>
    } else if (item.section === 'loader') {
      return isLoading && !pageRefresh ? (
        <LoadProgress visible={true} containerStyle={styles.LoaderContainer}/>
      ) : null
    } else if (item.section === 'emptyList') {
      return <EmptyListComponent />
    } else {
      return <View style={styles.ListView}><ListItem item={item} /></View>
    }
  }

  const getItemLayout = (data, index) => {
    return { length: TRANSACTION_ITEM_HEIGHT, offset: TRANSACTION_ITEM_HEIGHT * index, index }
  }

  if (!referralCode?.referralCode && isLoading) {
    return <LoadProgress visible={true} />
  }

  if (referralCode?.rafStatus !== 'active' && !isLoading) {
    return <NotEligibleForInvite />
  }

  return (
    <FlatList
      data={data}
      stickyHeaderIndices={[1]}
      refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}
      getItemLayout={getItemLayout}
      renderItem={renderItem}
      keyExtractor={(item, index) => String(index)}
      contentContainerStyle={styles.FlatListContainer}
      onEndReached={onEndReached}
      ListFooterComponent={listFooterComponent}
      onEndReachedThreshold={0.2}
    />
  )
})

export default Transactions
