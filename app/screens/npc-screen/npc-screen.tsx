import { CustomView, LoadProgress } from '@components'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { NpcNavigator } from '../../navigation/npc-navigator'
import NpcHeader from './components/npc-header/npc-header.tsx'
import { VideoModal } from './components/video-banner/video-modal.tsx'
import { makeStyles } from './npc-screen.styles'
import { NpcStateSelectModal } from './components/npc-state-select-modal/npc-state-select-modal'
import { ScoreCalculationModal } from './components/score-calculation-modal/score-calculation-modal.tsx'
import { useStores } from '@models'
import { MedalListModal } from './components/medal-list-modal/medal-list-modal.tsx'
import { NpcRulesModal } from './components/npc-rules-modal/npc-rules-modal.tsx'

export const NpcScreen = observer(() => {
  const store = useStores()
  const {
    scoreCalculationModalVisible,
    updateScoreCalculationModal,
    stateSelectModalVisible,
    medalList,
    setMedalList,
    isUserMedalsLoading,
    playBannerVideoUrl,
    updatePlayBannerVideoUrl,
    npcRulesModalVisible,
    updateNpcRulesModal
  } = store.NPCStore
  const [activeState, setActiveState] = useState(false)
  const [isLoading, setLoading] = useState(true)

  const refreshUserList = useRef(async () => {
    setLoading(true)
    await store.NPCStore.fetchIndiaLeaderboardData()
    setLoading(false)
  }).current

  useEffect(() => {
    refreshUserList()
  }, [])

  // To reset Modal state
  useEffect(() => {
    if (!stateSelectModalVisible)
      setTimeout(() => {
        setActiveState(false)
      }, 250)
    else setActiveState(true)
  }, [stateSelectModalVisible])

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <CustomView style={styles.Container}>
      <NpcHeader />
      <NpcNavigator />
      <ScoreCalculationModal
        scoreCalculationModalVisible={scoreCalculationModalVisible}
        updateScoreCalculationModal={updateScoreCalculationModal}
      />
      <MedalListModal medalList={medalList} setMedalList={setMedalList} />
      <NpcRulesModal npcRulesModalVisible={npcRulesModalVisible} updateNpcRulesModal={updateNpcRulesModal}/>
      {activeState && <NpcStateSelectModal />}
      {(isLoading || isUserMedalsLoading) && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
      <VideoModal playBannerVideoUrl={playBannerVideoUrl} updatePlayBannerVideoUrl={updatePlayBannerVideoUrl} />
    </CustomView>
  )
})
