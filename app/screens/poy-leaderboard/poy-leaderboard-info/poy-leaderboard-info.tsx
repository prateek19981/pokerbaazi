import { CustomText, CustomTouchableOpacity, CustomView, Icon, ScreenHeader } from '@components'
import { MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import InfoPageModal from '../components/info-page-modals/info-page-modal'
import { Loader } from '../components/loader'
import { PoyNoData } from '../components/no-data/no-data.tsx'

import { UserList } from '../components/user-list/user-list'
import { PoyLeaderboardUserData } from '../components/user-list/user-list.props.ts'
import { UserRank } from '../components/user-rank/user-rank'

import { makeStyles } from './poy-leaderboard-info.styles'
import { SVGS } from '@assets'

export interface PoyLeaderboardInfoProps {
  calledFromPoyHomeScreen?: boolean
  isModal?: boolean
  onTimerEnd?: FunctionType
  route?: {
    params?: {
      gameType: string
      promotionType: string
      selectedPromotionIndex?: number
      groupId: string
      startingIn: string
      isIntervalActive: boolean
      leaderBoardFinished: boolean
      isAfterStartTime: boolean
      title?: string
      desc?: string
      leaderboardId?: string
      goBackRoute?: string
      goBackRouteParams?: ObjectType
      stakesGroup?: string
      gameFormat?: string
      leaderboardDate?: string
      leaderboardTime?: string
      calledFromTxnScreen?: boolean
      promotionInfo?: string
      promotionUrls?: string
      promotionName?: string
      floatingNavigation?: string
    }
  }
}

export const PoyLeaderboardInfo: React.FunctionComponent<PoyLeaderboardInfoProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const { calledFromPoyHomeScreen, isModal, onTimerEnd, route } = props

  const { goBackRoute, calledFromTxnScreen = false, goBackRouteParams } = route?.params || {}

  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { userNickname } = store.AuthStore
  const { currentRouteName } = store.NavigationState

  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { userListScreen } = poyLeaderboardConfig

  const { userState } = store.UserStore.personalInformation
  const { userList, currentUser } = store.PoyLeaderboardStore
  const { updateIsListInfoModal1Open, updateIsListInfoModal2Open, updateIsOpenedFromUserListInfo } = store.PoyLeaderboardStore

  const flatListRef = useRef()
  const [floatView, setFloatView] = useState(!calledFromTxnScreen)
  const [isLoading, setLoading] = useState(true)

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  const refreshUserList = useRef(async () => {
    setLoading(true)
    await store.PoyLeaderboardStore.fetchPoyLeaderboardUserLists()
    setLoading(false)
  }).current

  useEffect(() => {
    refreshUserList()
  }, [])
  const onSearchClick = (): void => {
    navigation.navigate('GameCareerPlayerRank', { navigationFrom: 'skill-score-search' })
  }
  const RightComponent: ReactNode = useMemo(
    () => (
      <CustomView style={styles.SearchContainer}>
        <CustomTouchableOpacity testID={'poy-search-icon'} onPress={onSearchClick}>
          <SVGS.FilterSearchIcon height={24} width={24} fill={colors.palette.white}  style={styles.SearchContainer}/>
        </CustomTouchableOpacity>
      </CustomView>
    ),
    []
  )
  const CenterComponent: ReactNode = useMemo(
    () => (
      <CustomView style={styles.TitleContainer}>
        <CustomText style={styles.Title}>{userListScreen?.screenTitle}</CustomText>
        <CustomTouchableOpacity
          onPress={() => {
            updateIsOpenedFromUserListInfo(true)
            navigation.navigate('PoyLeaderboard')
          }}
        >
          <Icon name="header-question" color={colors.palette.white} size={20} />
        </CustomTouchableOpacity>
      </CustomView>
    ),
    []
  )
  const sameScoreUsers = currentUser?.points ? userList.filter((user: PoyLeaderboardUserData) => user?.points === currentUser?.points) : []
  const sameScoreCount = (sameScoreUsers || []).length - 1

  return (
    <View style={[styles.Container, isModal && styles.ContainerModal]}>
      {!(calledFromPoyHomeScreen || isModal) && (
        <ScreenHeader
          rightComponent={RightComponent}
          onBackButtonPress={onBackButtonPress}
          containerStyle={styles.HeaderContainer}
          centerComponent={CenterComponent}
        />
      )}
      {isLoading
        ? (
          <Loader colors={MY_LEADERBOARD_LOADER_COLORS} />
        )
        : (
          <View style={[styles.ListHeaderContainer, isModal && styles.ListHeaderContainerModal]}>
            {!userList.length
              ? (
                <PoyNoData onTimerEnd={onTimerEnd} isModal={isModal} calledFromPoyHomeScreen={calledFromPoyHomeScreen} />
              )
              : (
                <>
                  <UserList
                    calledFromPoyHomeScreen={calledFromPoyHomeScreen}
                    isModal={isModal}
                    setIsInfoModalOpen={updateIsListInfoModal1Open}
                    setIsTiedInfoModalOpen={updateIsListInfoModal2Open}
                    floatView={floatView}
                    setFloatView={setFloatView}
                    ref={flatListRef}
                    currentRouteName={currentRouteName}
                  />
                  {floatView && (currentUser?.username || userNickname) && userList?.length
                    ? (
                      <View style={[styles.floatView, (!currentUser.rank || sameScoreCount > 0) && styles.floatViewWithMessage]}>
                        <UserRank
                          rank={currentUser.rank}
                          username={currentUser.username || userNickname}
                          points={currentUser.points}
                          prize={currentUser.prize}
                          location={currentUser.location || userState}
                          rankJump={currentUser.rankJump}
                          scoreJump={currentUser.scoreJump}
                          sameScoreCount={sameScoreCount}
                          setIsTiedInfoModalOpen={updateIsListInfoModal2Open}
                        />
                      </View>
                    )
                    : null}
                </>
              )}
          </View>
        )}
      {!(calledFromPoyHomeScreen || isModal) && <InfoPageModal />}
    </View>
  )
})
