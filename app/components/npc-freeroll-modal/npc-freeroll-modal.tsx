import { getImage } from '@assets'
import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomView,
  ModalAnimation,
  ModalType,
  SwipeModal,
  TourneyListItem
} from '@components'
import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect } from 'react'
import { makeStyles } from './npc-freeroll-modal.styles'

export const NpcFreeRollModal: React.FC = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { npcFreerollPrize, deleteNpcFreerollData } = store.AppStateStore
  const { showNpcFreerollModal, setShowNpcFreerollModal } = store.NPCStore
  const currentRouteName = store.NavigationState.currentRouteName
  const onModalHide = (): void => {
    deleteNpcFreerollData()
    setShowNpcFreerollModal(false)
  }
  const getTournyData = (npcFreerollPrizeData) => {
    const {
      tournament_id: tourneyId,
      tournament_name: tourneyName,
      gtd_amount: winAmount,
      start_datetime: startTime,
      total_registered_players: playerCount,
      buy_in_amount: buyIn,
      status,
      server_id: serverId,
      server_url: serverUrl,
      first_rank_prize: firstRankPrize
    } = npcFreerollPrizeData
    const tournyData = {
      tourneyId,
      tourneyName,
      winAmount,
      startTime,
      playerCount,
      buyIn,
      status,
      serverId,
      firstRankPrize,
      serverUrl,
      __typename: 'Tournament'
    }
    return tournyData
  }

  const tournyData = getTournyData(npcFreerollPrize)

  const isDark = false
  const styles = makeStyles(colors, isDark)

  const onTourneyPress = (tourney: TourneyType): void => {
    navigation.navigate(tourney.isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        lobbyId: LOBBY_TYPE.TOURNEY,
        buyIn: tourney.buyIn,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        isNGE: tourney.isNGE
      }
    })
    onModalHide()
  }

  useEffect(() => {
    if (!Object.keys(npcFreerollPrize).length) setShowNpcFreerollModal(false)
    if (npcFreerollPrize?.start_datetime) {
      const diffInTime = new Date(npcFreerollPrize?.start_datetime).getTime() - new Date().getTime()
      if (diffInTime < 0) {
        onModalHide()
      }
    }
  }, [npcFreerollPrize])

  if (currentRouteName != 'Home') return
  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={showNpcFreerollModal}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
    >
      <CustomImageBackground style={styles.MainContainer} source={getImage('image_npc_freeroll_bg')} resizeMode="contain">
        <CustomImage source={getImage('image_npc_medals')} style={styles.Medals} />
        <CustomView style={styles.TextContainer}>
          <CustomText style={styles.HeadingText}>Congratulations</CustomText>
          <CustomText style={styles.SubHeadingText}>
            {'You’re from the National Poker Champion\'s State - you get a shot at a 1 Cr Freeroll!'}
          </CustomText>
        </CustomView>
        <CustomView style={styles.TournyContainer}>
          <TourneyListItem tourney={tournyData} onPress={() => onTourneyPress(tournyData)} isNewListing={false} />
        </CustomView>
      </CustomImageBackground>
    </SwipeModal>
  )
})
