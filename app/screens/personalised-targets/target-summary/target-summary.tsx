import React, { useRef, useState, useEffect } from 'react'
import { FlatList, RefreshControl, View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { Device, images } from '@utils'
import { colors, fonts } from '@theme'

import { styles } from './target-summary.styles'
import { TargetSummaryStats } from './components/target-summary-stats/target-summary-stats'
import { ActiveTargetItem } from './components/active-target-item/active-target-item'
import { RecentClaimHeader } from './components/recent-claims-header/recent-claims-header'
import { useStores } from '@models'
import { ClaimedDetailItem } from '../../../screens/recent-claims/components/claimed-detail-row/claimed-detail-row'

interface TargetSummaryScreenProps {
  route: any
}

export const TargetSummary: React.FunctionComponent<TargetSummaryScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { recentClaims: list, isLoadingRecentClaims } = store.UserStore

  const { goBackRoute, goBackRouteParams } = props.route.params || {}
  const [isRefreshing, setRefreshing] = useState(false)

  useEffect(() => {
    store.UserStore.fetchRecentClaims()
  }, [])

  const hasActiveTargets = true
  const hasExpiredTargets = true

  console.log(" lis=====> ", list);
  

  const tempData = [{ type: 'targetSummaryStats' }, {type: 'noActiveTargets'}]
  if(hasActiveTargets){
      tempData[1] = {type: 'activeTargets'}
  }
  if (!list?.length) {
    tempData.push({ type: 'recentClaimsEmptyList' })
  } else {
    tempData.push({ type: 'recentClaimsHeader' }, ...list, {type: 'viewAllClaims'})
  }

  const handleViewExpiredTargets = () => {
      navigation.navigate('ExpiredTargetsList')
  }

  const EmptyListItem = () => {
    return (
      <GenericErrorLottie
        containerStyle={styles.LottieContainerStyle}
        isLottie={false}
        isImage={true}
        lottieSource={images['no_claim_icon']}
        detail={'No Claims Yet!'}
        info={'Your completed targets and rewards will be shown here.'}
        style={styles.EmptyListContainer}
      />
    )
  }

  const ViewExpiredTargets = () => (
    <CustomTouchableOpacity onPress={handleViewExpiredTargets} style={{
        paddingVertical: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    }}>
        <Text style={{
            fontSize: 14,
            lineHeight: 16.8,
            color: colors.palette.white
        }}>
          View expired targets
        </Text>
        <CustomImage tintColor={colors.palette.white} resizeMode={'contain'} source={images['thin_arrow_down']} style={{
          height: 5,
          width: 9,
          marginLeft: 6,
          transform: [{rotate: '-90deg'}]
          }} />
    </CustomTouchableOpacity>
  )

  const handleViewAllClaimPress = useRef(() => navigation.navigate('RecentClaims')).current

  const ViewAllClaims = () => (
    <View style={{
        paddingTop: 24,
        backgroundColor: colors.palette.white,
    }}>
        <CustomTouchableOpacity onPress={handleViewAllClaimPress} style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            <Text style={{
                fontSize: 14,
                lineHeight: 16.8,
                color: colors.palette.black,
                fontFamily: fonts.medium,
            }}>
            VIEW ALL CLAIMS 
            </Text>
            <CustomImage tintColor={colors.palette.black} resizeMode={'contain'} source={images['thin_arrow_down']} style={{
            height: 5,
            width: 9,
            marginLeft: 6,
            transform: [{rotate: '-90deg'}]
            }} />
        </CustomTouchableOpacity>
    </View>
  )

  const NoActiveTargets = () => {
      return(
          <View style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 24,
          }}>
              <CustomImage source={images['no_active_target']} style={{
                  width: Device.screenWidth - 32,
                  height: 134,
              }} />
              {
                  hasExpiredTargets ? 
                  <ViewExpiredTargets /> : null
              }
          </View>
      )
  }

  const handleActiveTargetPress = () => {
      navigation.navigate('TargetDetails')
  }

  const GetActiveTargets = () => {
      return(
          <View style={{
            marginBottom: 24,
          }}>
              {
                [1,2].map(item =>
                    <CustomTouchableOpacity onPress={handleActiveTargetPress}>
                        <ActiveTargetItem />
                    </CustomTouchableOpacity>
                )
              }
              {
                  hasExpiredTargets ? 
                  <ViewExpiredTargets /> : null
              }
          </View>
      )
  }

  const RecentClaimItem = ({item}) => (
    <View style={{
        backgroundColor: colors.palette.white,
        paddingHorizontal: 16,
    }}>
        <View style={{
            // borderTopWidth: 1,
            minHeight: 77,
            alignItems: 'center',
            paddingTop: 10,
            borderColor: colors.palette.grey
        }}>
            <ClaimedDetailItem {...item} />
        </View>
    </View>
)    

  const renderItem = ({ item }) => {
    switch (item.type) {
        case 'targetSummaryStats':
            return <TargetSummaryStats />
        case 'noActiveTargets':
            return <NoActiveTargets />
        case 'activeTargets':
            return <GetActiveTargets />
        case 'recentClaimsEmptyList':
            return <EmptyListItem />
        case 'recentClaimsHeader': 
            return <RecentClaimHeader />
        case 'viewAllClaims': 
            return <ViewAllClaims />
        default:
            return <RecentClaimItem item={item} />
    }
  }

  const onRefresh = useRef(async () => {
    await setRefreshing(true)
    setRefreshing(false)
  }).current

  return (
    <CustomImageBackground style={{
        flex: 1
    }} source={images['target_summary_bg']}>
      <ScreenHeader
        title={'Your Targets'}
        containerStyle={{
            backgroundColor: 'transparent'
        }}
      />
      {isRefreshing ? (
        <LoadProgress containerStyle={styles.LoadingContainer}/>
      ) : (
        <FlatList
          keyExtractor={(_, index) => `target-summary-${index}`}
          stickyHeaderIndices={[2]}
          removeClippedSubviews={false}
          data={tempData}
        //   refreshing={isRefreshing}
        //   refreshControl={
        //     <RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh} />
        //   }
          renderItem={renderItem}
          ListFooterComponent={
            list?.length ? (
              <View style={[styles.ListFooter, { height: list.length <= 6 ? 300 - (list.length * 50) : 50 }]} />
            ) : null
          }
        />
      )}
    </CustomImageBackground>
  )
})
