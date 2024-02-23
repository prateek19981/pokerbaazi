import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { FilterButtonsNew, GenericErrorLottie, HeaderAddCashButton, IconHeader, OpenFaceList, ScreenHeader } from '@components'
import { delay, GameLobbyUtils, images, TRACK_EVENTS } from '@utils'
import { OPEN_FACE_FILTERS } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { makeStyles } from './home-open-face.styles'
import { HomeOpenFaceSortModal } from '../home-open-face-sort-modal/home-open-face-sort-modal'

export interface HomeOpenFaceProps {
  route: any
}

const customProps = {
  title: 'Open Face',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

// const dropDownData = [
//   {
//     title: 'OFP Rewards',
//     IconName: 'ofc-pineapple',
//     navigateTo: 'AllOfcPromotions',
//     navigationParams: {
//       screen: 'Open Face',
//       goBackRoute: 'HomeOpenFace',
//     },
//   },
//   {
//     title: 'How to play OFP',
//     IconName: 'more-about',
//     navigateTo: 'HomeOpenFaceHtp',
//     navigationParams: {
//       screen: 'Open Face',
//       goBackRoute: 'HomeOpenFace',
//     },
//   }
// ]

export const HomeOpenFace: FunctionComponent<HomeOpenFaceProps> = observer((props) => {
  const { route } = props

  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isLoading, isFailed, filteredList, filterDetails, isFilterModalVisible, } = store.HomeOpenFaceGroupsStore

  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const showBannersOnListing = store.AppStaticConfigStore.cashGameConfig?.showBanners
  const showBanners = showBannersOnListing && !store.AppStaticConfigStore.playStoreHideDetails
  const listBanners = store?.AppConfigStore?.ofcGamesList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const onGamePress = useRef((item) => {
    GameLobbyUtils.onOFCItemPress(item, navigation, store)
  }).current

  const onRefresh = async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchOFCListing(true, store)
    setRefreshing(false)
  }

  const onBackButtonPress = useRef(() => {
    GameLobbyUtils.onBackButtonPress(goBackRoute, goBackRouteParams, navigation)
  }).current

  const onViewAllFiltersPress = useRef(() => {
    store.HomeOpenFaceGroupsStore.setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef(() => {
    store.HomeOpenFaceGroupsStore.setIsFilterModalVisible(false)
  }).current

  useEffect(() => {
    store.AuthStore.checkPokerSessionOFC()
    if (!(store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable')) {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    (async () => {
      if (store.isLobbyOfcConnected) {
        await delay(300)
        await GameLobbyUtils.fetchOFCListing(false, store)
        setFetchingData(false)
      }
    }) ()
  }, [store.isLobbyOfcConnected])

  useEffect(() => {
    return () => {
      store.HomeOpenFaceGroupsStore.clearList()
    }
  }, [])

  const onHelpPress = useRef(() => {
    navigation.navigate('HomeOpenFaceHtp')
  }).current

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton/>
      <IconHeader icon="header-question"
        color={colors.palette.white}
        size={24}
        style={[styles.TableRoundButton, styles.IconMore]}
        onPress={onHelpPress}
      />
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
      />
      <FilterButtonsNew
        filters={OPEN_FACE_FILTERS}
        filterDetails={filterDetails}
        onViewAllFiltersPress={onViewAllFiltersPress}
        eventName={TRACK_EVENTS.OFC_FILTER_APPLIED}
        mainFilterTitle={'Sort'}
      />
      <View style={styles.ListContainer}>
        {
          isFailed ? (
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noInternetAvailable`)}
              actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
              lottieSource={images['image_no_internet']}
              isLottie={false}
              isImage={true}
              onPress={() => GameLobbyUtils.fetchOFCListing(false, store)}
            />
          ) : (
            <OpenFaceList
              isLoading={isFetchingData || isLoading}
              isRefreshing={isRefreshing}
              list={filteredList}
              onRefresh={onRefresh}
              onItemPress={onGamePress}
              banners={(listBanners && showBanners) ? listBanners : null}
              openTablesConfigIds={store.PokerTables.openTablesConfigIds}
            />
          )
        }
      </View>
      <HomeOpenFaceSortModal isVisible={isFilterModalVisible} onModalClose={onHideAllFilters}/>
    </View>
  )
})
