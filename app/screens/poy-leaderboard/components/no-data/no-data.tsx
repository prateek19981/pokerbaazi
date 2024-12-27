import { getImage } from '@assets'
import { CustomImage, CustomText, CustomView } from '@components'
import { isPreCase } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { ImageBackground } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { PreTimer } from '../pre-timer/pre-timer'
import { makeStyles } from './no-data.styles'

interface PoyNoDataProps {
  onTimerEnd?: FunctionType
  isModal?: boolean
  calledFromPoyHomeScreen?: boolean
}

export const PoyNoData: React.FC<PoyNoDataProps> = observer(({ onTimerEnd, isModal, calledFromPoyHomeScreen }: any) => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { preCase } = poyLeaderboardConfig || {}
  const { startDate } = preCase || {}

  const isPreCaseValue = isPreCase(poyLeaderboardConfig)

  const modalStyle = isModal ? styles.StartsInImgModalView : styles.StartsInImgView

  return (
    <ImageBackground style={modalStyle} source={getImage('poy_leaderboard_start_in')}>
      <CustomView style={styles.StartsInDateView}>
        <CustomText style={styles.LeaderboardStarts}>
          {isPreCaseValue ? poyLeaderboardConfig?.startsInTitle : poyLeaderboardConfig?.noRankGeneratedTitle}
        </CustomText>
        {isPreCaseValue
          ? (
            <ImageBackground resizeMode={'contain'} style={styles.StartsInBadgeView} source={getImage('poy_leaderboard_start_in_badge')}>
              <PreTimer cooldownDate={startDate} screenId={'poyPreTimer'} timerEndHandler={onTimerEnd} />
            </ImageBackground>
          )
          : (
            <LinearGradient style={styles.LiveView} colors={['#28282E', '#1A1A1C']}>
              <CustomText style={styles.LiveText}>{poyLeaderboardConfig?.noRankGeneratedMessage}</CustomText>
            </LinearGradient>
          )}
      </CustomView>
      {(calledFromPoyHomeScreen || isModal) && (
        <CustomView style={styles.StartsInImgModalView}>
          <CustomImage source={getImage('image_header_gradient_bg')} style={styles.HeaderGradient} resizeMode="stretch" />
          <CustomText style={styles.TopText}>{poyLeaderboardConfig.userListScreen.screenTitle}</CustomText>
        </CustomView>
      )}
    </ImageBackground>
  )
})
