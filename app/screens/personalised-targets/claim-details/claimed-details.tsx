import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, LoadProgress, ScreenHeader } from '@components'
import { DETAILS_INITIAL_PAGE_NUM, DETAILS_LIMIT } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'

import { DetailItem } from './components/details-item'

import { makeStyles } from './claimed-details.styles'

interface ClaimDetailsProps {
  route: { params: { targetId: number | string } }
}

export const ClaimDetails: FunctionComponent<ClaimDetailsProps> = observer((props) => {
  const store = useStores()
  const { claimDetails, isLoadingClaimDetails, fetchClaimDetails, totalDetails } = store.PersonalisedTargetStore
  const { colors, isDark } = useTheme()
  const { targetId = 0 } = props?.route?.params
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [pageRefresh, setPageRefresh] = useState(false)
  const [pageNum, setPageNum] = useState(DETAILS_INITIAL_PAGE_NUM)
  const styles = makeStyles(colors, isDark)

  const onEndReached = async () => {
    if (isRefreshingFromBottom || totalDetails <= DETAILS_LIMIT * (pageNum + 1)) return
    setIsRefreshingFromBottom(true)
    await fetchClaimDetails(targetId,
      pageNum + 1,
    )
    setIsRefreshingFromBottom(false)
    setPageNum(pageNum + 1)
  }
  const setPageToInitialNum = () => {
    if (pageNum !== DETAILS_INITIAL_PAGE_NUM) {
      setPageNum(DETAILS_INITIAL_PAGE_NUM)
    }
  }
  useEffect(() => {
    if (isLoadingClaimDetails) return
    if (pageRefresh) {
      setPageToInitialNum();
      (async () => {
        await fetchClaimDetails(targetId, DETAILS_INITIAL_PAGE_NUM)
        setPageRefresh(false)
      })()
    }
  }, [pageRefresh])

  const onRefresh = useCallback(() => {
    setPageRefresh(true)
  }, [])

  useEffect(() => {
    targetId && fetchClaimDetails(targetId, pageNum)
  }, [targetId])

  useEffect(() => {
    
    return () => {
      store.PersonalisedTargetStore.updateDetailsData([])
      store.PersonalisedTargetStore.updateTotalRecords(0)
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
    const isEnd = index === claimDetails.length - 1
    return (<DetailItem {...item} index={index} isEnd={isEnd} />)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={translate('personalisedTarget.coinsLedger')}
        titleColor={colors.headerTitleColor}
      />
      <View style={styles.InnerContainer}>
      {
        isLoadingClaimDetails && claimDetails?.length === 0
          ? <LoadProgress visible={true} /> : (
          <>
          {
            claimDetails && claimDetails.length > 0 ? (
              <FlatList
                keyExtractor={(item, index) => `${item.targetName}${index}`}
                data={claimDetails}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}
                onEndReachedThreshold={0.2}
                onEndReached={onEndReached}
              />
            ) : <ErrorView/>
          }
          </>
          )
        }
        </View>
    </View>
  )
})
