import { CustomLottieView, Nudge } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import React, { FC, JSX, memo, useRef } from 'react'
import { View } from 'react-native'
import bulbLottie from '../../assets/bulb-lottie.json'

import { makeStyles } from './sattelite-nudge.styles'

export const SatelliteNudge: FC = memo(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const openSatelliteExplanation = useRef(() => {
    navigation.navigate('HomeTourneySatelliteExplanation')
  }).current

  const LeftIconComponent = (): JSX.Element => <CustomLottieView style={styles.LottieView} source={bulbLottie} loop={true} autoPlay={true} />

  const ActionComponent = (): JSX.Element => <View style={styles.TournamentStatusArrow} />

  return (
    <Nudge
      title={'What are Satellites & Flights?'}
      description={'Know how to win more for less'}
      actionText={'View'}
      containerStyle={styles.NudgeContainer}
      onContainerPress={openSatelliteExplanation}
      onClose={() => store.HomeTourneysDetails.setShowStatusSatelliteNudge(false)}
      LeftIconComponent={() => <LeftIconComponent />}
      ActionComponent={() => <ActionComponent />}
    />
  )
})
