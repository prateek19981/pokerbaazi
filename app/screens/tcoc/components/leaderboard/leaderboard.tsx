import { CustomView } from '@components'
import { TcocLeaderboardInfo } from './leaderboard-info'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './leaderboard.styles'

export interface ModalType1Data {
  title: string
  description1: string
  formula: string
  description2: string
}

export interface ModalType2Data {
  title: string
  description: string
}

interface TcocLeaderBaordProps {
  data: {
    leaderboardId: string
    modalType1: ModalType1Data
    modalType2: ModalType2Data
  }
}

export const TcocLeaderBaord: React.FC<TcocLeaderBaordProps> = (props) => {

  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { leaderboardId = '', modalType1, modalType2 } = props?.data || {}

  return (
    <CustomView style={styles.HomeUserListContainer}>
      <TcocLeaderboardInfo
        modalType1={modalType1}
        modalType2={modalType2}
        calledFromPoyHomeScreen
        leaderboardId={leaderboardId} />
    </CustomView>
  )
}
