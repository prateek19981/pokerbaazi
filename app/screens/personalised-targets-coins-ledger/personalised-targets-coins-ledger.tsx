import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomImage, CustomText, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'

import { PersonalisedTargetDetailsItem } from './components/personalised-targets-coins-ledger-details-item'

import { makeStyles } from './personalised-targets-coins-ledger.styles'

interface ClaimDetailsProps {
  route: { params: { targetId: number | string } }
}

export const PersonalisedTargetsCoinsLedger: FunctionComponent<ClaimDetailsProps> = observer((props) => {
  const { targetId = 0 } = props?.route?.params || {}

  const store = useStores()
  const { coinsLedger } = store.PersonalisedTargetStore
  const { colors, isDark } = useTheme()

  const [isLoading, setLoading] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoadingMore, setLoadingMore] = useState(false)

  const styles = makeStyles(colors, isDark)

  const getCoinsLedgerData = async (isRefreshing, isLoadingMore) => {
    const setLoader = isRefreshing ? setRefreshing : isLoadingMore ? setLoadingMore : setLoading
    setLoader(true)
    await store.PersonalisedTargetStore.fetchCoinsLedger(targetId, isLoadingMore)
    setLoader(false)
  }

  const onEndReached = () => {
    getCoinsLedgerData(false, true)
  }

  const onRefresh = useCallback(() => {
    getCoinsLedgerData(true, false)
  }, [])

  useEffect(() => {
    targetId && getCoinsLedgerData(false, false)
  }, [targetId])

  useEffect(() => {
    return () => {
      store.PersonalisedTargetStore.resetClaimDetails()
    }
  }, [])

  const ErrorView = () => {
    return (
      <View style={styles.ErrorContainer}>
        <CustomImage resizeMode={'contain'} style={styles.LottieView} source={images['no_claimed_details']} />
        <CustomText style={styles.ErrorDetail}>{translate(`emptyStateMessages.noClaimedTitle`)}</CustomText>
        <CustomText style={styles.ErrorInfo}>{translate(`emptyStateMessages.noClaimedDetails`)}</CustomText>
      </View>
    )
  }

  const renderItem = ({ item, index }) => {
    const isEnd = index === coinsLedger.length - 1
    return (<PersonalisedTargetDetailsItem {...item} index={index} isEnd={isEnd} />)
  }

  const listFooter = useRef(() => <View style={styles.ListFooter} />).current
  const listKeyExtractor = useRef((item, index) => `${item.targetName}${index}`).current

  return (
    <View style={styles.Container}>

      <ScreenHeader title={translate('personalisedTarget.coinsLedger')} />

      <View style={styles.InnerContainer}>
        <CustomFlashList
          keyExtractor={listKeyExtractor}
          data={coinsLedger}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
          onEndReachedThreshold={0.2}
          onEndReached={onEndReached}
          isLoading={isLoading && !isRefreshing && !isLoadingMore}
          ListEmptyComponent={ErrorView}
          ListFooterComponent={listFooter}
        />
      </View>
    </View>
  )
})
