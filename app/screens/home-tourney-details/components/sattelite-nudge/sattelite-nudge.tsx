import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomLottieView, Nudge } from '@components'
import { useStores } from '@models'

import { makeStyles } from './sattelite-nudge.styles'
import { useTheme } from '@theme'
import bulbLottie from '../../assets/bulb-lottie.json'
import { View } from 'react-native'

export interface SatelliteNudgeProps {

}

export const SatelliteNudge: React.FunctionComponent<SatelliteNudgeProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const openSatelliteExplanation = useRef(() => {
    navigation.navigate('HomeTourneySatelliteExplanation')
  }).current

  const LeftIconComponent = () => {
    return (
      <CustomLottieView style={styles.LottieView} source={bulbLottie} loop={true} autoPlay={true} />
    )
  }

  const ActionComponent = () => {
    return (
      <View style={styles.TournamentStatusArrow}/>
    )
  }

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
