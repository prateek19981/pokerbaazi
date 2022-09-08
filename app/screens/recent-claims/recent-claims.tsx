import React, { FunctionComponent, useEffect, useRef } from 'react'
import { FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { CleverTap } from '@services'
import { Device, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import Trophy from './assets/trophy.svg'
import { makeStyles } from './recent-claims.styles'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { ClaimedDetailItem } from './components/claimed-detail-row/claimed-detail-row'

interface RecentClaimsProps
 {}

export const RecentClaims: FunctionComponent<RecentClaimsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { recentClaims, isLoadingRecentClaims } = store.UserStore
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  console.log("recentClaims", recentClaims)

  useEffect(() => {
    store.UserStore.fetchRecentClaims()
  }, [])

  const handleShowFilterModal = useRef(() => {
    navigation.navigate('RecentClaimsFilterModal')
  }).current

  const renderItem = useRef(({ item }) => {
    return (
      <ClaimedDetailItem {...item} />
    )
  }).current

  const ListHeader = () => {
    return <>
    <View style={styles.Header}>
    <View style={styles.LeftContainer}>
      <Trophy width={12} height={13} />
      <Text style={styles.Heading}>Completed Target</Text>
    </View>
    <View style={styles.RightContainer}>
      <CustomImage source={images['image_money']} style={styles.ImageIcon} />
      <Text style={styles.Heading}>Prize</Text>
    </View>
    </View>
    </>
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={'Recent Claims'}
        titleColor={colors.headerTitleColor}
        isModal={true}
      />
      <View style={styles.InnerContainer}>
        <CustomTouchableOpacity onPress={handleShowFilterModal} style={styles.FilterIconContainer}>
            <CustomImage source={images['filter_icon']} tintColor={ colors.palette.greyA6A } style={styles.FilterIcon} resizeMode={'contain'} />
            <Text style={styles.FilterText}>
              Filter
            </Text>
          </CustomTouchableOpacity>
          {/* <ScrollView style={styles.DetailsContainer} scrollEnabled={(Device.windowHeight <= 740)} showsVerticalScrollIndicator={false}> */}
          {
            isLoadingRecentClaims
              ? <LoadProgress visible={true} /> : (
                <>
                  {
                    recentClaims && recentClaims.length > 0 ? (
                      <FlatList
                        keyExtractor={(item, index) => `${item.targetName}${index}`}
                        data={recentClaims}
                        renderItem={renderItem}
                        ListHeaderComponent={<ListHeader/>}
                      />
                    ) : (
                      <GenericErrorLottie
                        detail={translate(`emptyStateMessages.noClaimedTargets`)}
                        lottieSource={images['image_no_results']}
                        isLottie={false}
                        isImage={true}
                      />
                    )
                  }
                </>
              )
          }
        {/* </ScrollView> */}
      </View>
    </View>
  )
})
