import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import React from 'react'
import { CustomButton } from '../custom-button'
import { CustomImage, CustomText, CustomView } from '../custom-native-components'
import { makeStyles } from './poy-leaderboard-updation-modal.styles'
import { getImage } from '@assets'
import { observer } from 'mobx-react-lite'
import { PoyLeaderboardUpdateTile } from '../poy-leaderboard-update-tile'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const PoyLeaderboardUpdationModal: React.FC = observer(() => {
  const store = useStores()
  const { currentUserModalData, updatePoyHomeModalVisible, poyHomeModalVisible } = store.PoyLeaderboardStore
  const { updatePoyLeaderboardHomeModalSeenDate } = store.AppStateStore
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { homeScreenModal } = poyLeaderboardConfig
  const { header = '', subHeader = '', motivationalMessage } = homeScreenModal
  const styles = makeStyles()
  const { username, location, points, rank, rankJump, scoreJump, prize, img } = currentUserModalData
  const isInItm = prize != '' && prize != '0'
  const currentRouteName = store.NavigationState.currentRouteName

  const isRankUp = rankJump > 0
  const onModalHide = (): void => {
    updatePoyLeaderboardHomeModalSeenDate()
    updatePoyHomeModalVisible(false)
  }
  const eventFunction = (): void => {
    let state = 'constant_rank'
    if (isInItm) state = 'in_the_money'
    else if (rankJump > 0) state = 'up_rank'
    else if (rankJump < 0) state = 'down_rank'
    trackEventCleverTap(TRACK_EVENTS.POY_NUDGE_CLICKED, store?.AuthStore, { state: state })
  }

  const navigation = useNavigation()

  const getBackgroundImage = () => {
    if (rankJump > 0) return 'image_rank_up_bg'
    else if (rankJump < 0) return 'image_rank_down_bg'
    else return 'image_rank_no_change_bg'
  }

  const backgroundImage = getBackgroundImage()

  if (currentRouteName != 'Home') return
  return (
    <SwipeModal
      tag={'ReKycModal'}
      isVisible={poyHomeModalVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.MainContainer}>
        <CustomText style={styles.PrimaryHeader}>{header}</CustomText>
        <CustomText style={styles.SecondaryHeader}>{subHeader}</CustomText>
        <CustomImage source={getImage(backgroundImage)} style={styles.ArrowImages} />
        <CustomView style={styles.StatsTile}>
          <PoyLeaderboardUpdateTile
            userName={username}
            state={location}
            points={points}
            rank={rank}
            rankJump={rankJump}
            scoreJump={scoreJump}
            itmMessage={
              rank === 1
                ? motivationalMessage?.rankFirst.message
                : isRankUp
                  ? motivationalMessage?.rankUpItm.message
                  : motivationalMessage?.rankDownItm.message
            }
            motivationalMsg={motivationalMessage?.rankNoChange.message}
            prizeAmount={prize}
            avatarImage={img}
            isInItm={isInItm}
          />
        </CustomView>
        {rankJump != 0 && !isInItm && (
          <CustomView>
            <CustomView style={styles.MsgContainer}>
              <CustomImage source={getImage('image_hint')} style={styles.LightBulbIcon} />
              <CustomView style={styles.MsgTextContainer}>
                <CustomText style={styles.MsgHeader}>
                  {isRankUp ? motivationalMessage?.rankUp?.header : motivationalMessage?.rankDown?.header}
                </CustomText>
                <CustomText style={styles.MsgText}>
                  {isRankUp ? motivationalMessage?.rankUp?.message : motivationalMessage?.rankDown?.message}
                </CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
        )}
        <CustomButton
          title={poyLeaderboardConfig?.navigationButtonText}
          titleStyle={styles.ButtonTitleStyle}
          containerStyle={styles.ButtonStyle}
          onPress={() => {
            onModalHide()
            eventFunction()
            navigation.navigate('PoyLeaderboard')
          }}
        />
      </CustomView>
    </SwipeModal>
  )
})
