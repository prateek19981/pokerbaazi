import { Lotties } from '@assets'
import { CustomView, CustomLottieView } from '@components'
import { Device } from '@utils'
import React from 'react'
import { StyleSheet, ViewStyle } from 'react-native'

const styles = StyleSheet.create({
  HandLottiePlayerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 20
  },
  HandLottie: {
    width: Device.horizontalScale(150),
    height: Device.horizontalScale(150),
    bottom: Device.horizontalScale(30),
    left: Device.horizontalScale(30)
  },
  ArrowLottieContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 20
  },
  ArrowLottie: {
    width: Device.horizontalScale((200 * 300) / 500), // h: 500, w: 300
    height: Device.horizontalScale(200),
    bottom: -Device.horizontalScale(180)
  }
})

export const HandLottiePlayer: React.FC = () => (
  <CustomView pointerEvents="none" style={styles.HandLottiePlayerContainer}>
    <CustomLottieView autoPlay loop style={styles.HandLottie} source={Lotties.TrophyTutorialHand} />
  </CustomView>
)
export const ArrowLottiePlayer: React.FC<{ customLottieStyle?: ViewStyle }> = ({ customLottieStyle = {} }) => (
  <CustomView pointerEvents="none" style={styles.ArrowLottieContainer}>
    <CustomLottieView autoPlay loop style={[styles.ArrowLottie, customLottieStyle]} source={Lotties.TrophyTutorialArrow} />
  </CustomView>
)
