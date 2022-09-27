import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { makeStyles } from './claimed-details.styles'
import { translate } from '@translate'
import { DetailItem } from './components/details-item.tsx'
import { DETAILS_INITIAL_PAGE_NUM, DETAILS_LIMIT } from '@constants'

interface ClaimDetailsProps
 {
  route: {params: {targetId: number | string}}
 }

export const ClaimDetails: FunctionComponent<ClaimDetailsProps> = observer((props) => {
  const store = useStores()
  const { claimDetails, isLoadingClaimDetails, fetchClaimDetails, totalDetails } = store.PersonalisedTargetStore
  const { colors, isDark } = useTheme()
  const { targetId } = props.route.params
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [pageRefresh, setPageRefresh] = useState(false)
  const [pageNum, setPageNum] = useState(DETAILS_INITIAL_PAGE_NUM)
  const styles = makeStyles(colors, isDark)

  useEffect(() => {
    targetId && fetchClaimDetails(targetId, pageNum)
  }, [targetId])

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
      setPageToInitialNum()
      ;(async () => {
        await fetchClaimDetails(targetId,
          DETAILS_INITIAL_PAGE_NUM,
        )
        setPageRefresh(false)
      })()
    }
  }, [pageRefresh])

  const onRefresh = useCallback(() => {
    setPageRefresh(true)
  }, [])
  const renderItem = ({ item, index }) => {
    const isEnd = index === claimDetails.length - 1
    return (
      <DetailItem {...item} index={index} isEnd={isEnd} />
    )
  }

  const error = () => {
    return <View style={styles.ErrorContainer}>
      <CustomImage resizeMode={'contain'} style={styles.LottieView} source={images['no_claimed_details']} />
      <Text style={styles.ErrorDetail}>{translate(`emptyStateMessages.noClaimedTitle`)}</Text>
      <Text style={styles.ErrorInfo}>{translate(`emptyStateMessages.noClaimedDetails`)}</Text>
    </View>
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
            ) : error()
          }
          </>
          )
        }
        </View>
    </View>
  )
})
