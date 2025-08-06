import { CustomButton, CustomText, CustomView, ScreenHeader } from '@components'
import { MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { UserList } from './user-list/user-list'
import { UserRank } from './user-rank/user-rank'
import { makeStyles } from './leaderboard-info.styles'
import { Loader } from './loader/loader'
import { InfoModal } from './info-modal/info-modal'
import { ModalType1Data, ModalType2Data } from './leaderboard'

export interface TcocLeaderboardInfoProps {
  calledFromPoyHomeScreen?: boolean
  leaderboardId: string
  modalType1: ModalType1Data
  modalType2: ModalType2Data
  isModal?: boolean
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

export const TcocLeaderboardInfo: React.FunctionComponent<TcocLeaderboardInfoProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const { calledFromPoyHomeScreen, isModal, route } = props

  const { goBackRoute, calledFromTxnScreen = false, goBackRouteParams } = route?.params || {}

  const leaderboardId = props?.leaderboardId || route?.params?.leaderboardId || ''

  const modalType1 = props?.modalType1 || route?.params?.modalType1 || {}
  const modalType2 = props?.modalType2 || route?.params?.modalType2 || {}

  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { userNickname } = store.AuthStore
  const { currentRouteName } = store.NavigationState
  const { userState } = store.UserStore.personalInformation
  const { userList, currentUser } = store.TcocLeaderboardStore

  const { updateIsListInfoModal1Open, updateIsListInfoModal2Open } = store.TcocLeaderboardStore

  const flatListRef = useRef()
  const [floatView, setFloatView] = useState(!calledFromTxnScreen)
  const [isLoading, setLoading] = useState(true)

  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  const refreshUserList = useRef(async () => {
    setLoading(true)
    await store.TcocLeaderboardStore.fetchTcocLeaderboardUserLists(leaderboardId)
    setLoading(false)
  }).current

  useEffect(() => {
    refreshUserList()
    store.TcocLeaderboardStore.setModalType1Data(modalType1)
    store.TcocLeaderboardStore.setModalType2Data(modalType2)
  }, [])

  const CenterComponent: ReactNode = useMemo(
    () => (
      <CustomView style={styles.TitleContainer}>
        <CustomText style={styles.Title}>Leaderboard</CustomText>
      </CustomView>
    ),
    []
  )
  const sameScoreUsers = currentUser?.points ? userList.filter((user) => user?.points === currentUser?.points) : []
  const sameScoreCount = (sameScoreUsers || []).length - 1

  return (
    <>
      <CustomView style={[styles.Container, isModal && styles.ContainerModal, !calledFromPoyHomeScreen && styles.BgBlack]}>
        {!(calledFromPoyHomeScreen || isModal) && (
          <ScreenHeader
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
            <CustomView style={[styles.ListHeaderContainer, isModal && styles.ListHeaderContainerModal]}>
              {!userList.length
                ? (
                  null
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
                        <CustomView style={[styles.floatView, (!currentUser.rank || sameScoreCount > 0) && styles.floatViewWithMessage, !calledFromPoyHomeScreen && styles.BgBlack]}>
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
                        </CustomView>
                      )
                      : null}
                  </>
                )}
            </CustomView>
          )}
      </CustomView>
      { calledFromPoyHomeScreen && (userList?.length > 0)
        ? <CustomButton
          onPress={() => { navigation.navigate('TcocLeaderboard', { leaderboardId, modalType1, modalType2 }) }}
          title={'View Leaderboard'}
          type="solid"
          style={styles.ViewButton}
          titleStyle={styles.ViewButtonText}
        />
        : null}
      <InfoModal
      />
    </>
  )
})
