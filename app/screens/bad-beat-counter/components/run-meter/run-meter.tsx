import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { styles } from './run-meter.styles'
import { CustomText, CustomImage, CustomTouchableOpacity, CustomImageBackground } from '@components'
import { images } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { getRunMeterData } from '../../bad-beat-counter.utils'

export const RunMeter: React.FC = () => {
  const store = useStores()
  const { runMeterStates, defaultRunMeterState, runMeterGuide } = store.AppStaticConfigStore.badBeatCounterConfig
  const { runMeterScore, setBadBeatCommonModalVisibility } = store.BadBeatCounterStore

  const [currentState, setCurrentState] = useState(defaultRunMeterState)

  const onPress = () => {
    setBadBeatCommonModalVisibility(true, runMeterGuide)
  }

  useEffect(() => {
    setCurrentState(getRunMeterData(runMeterScore, runMeterStates, defaultRunMeterState))
  }, [])

  return (
    <View testID="run_meter_whole">
      <View style={styles.TitleContainer}>
        <View style={styles.Flex} testID="run_meter">
          <CustomText style={styles.Title}>{translate('badBeatCounter.runMeter')}</CustomText>
          <CustomTouchableOpacity activeOpacity={0.7} style={styles.IconContainer} onPress={onPress}>
            <CustomImage style={styles.Icon} source={images['image_run_meter_icon']} resizeMode={'contain'} />
          </CustomTouchableOpacity>
        </View>
      </View>
      <CustomImageBackground source={images[`image_run_score_${currentState.imageName}`]} style={styles.Container} resizeMode={'contain'}>
        {
          runMeterGuide?.runMeterSubtitle
            ? <CustomText style={styles.RunMeterHint}>{`${runMeterGuide?.runMeterSubtitle}`} </CustomText>
            : <></>
        }
        <CustomImageBackground style={styles.RunMeterTextBackground} resizeMode={'contain'} source={images['image_run_meter_text_bg']}>
          <CustomText style={styles.RunMeterText}>{currentState.runMeterText}</CustomText>
        </CustomImageBackground>
      </CustomImageBackground>
    </View>
  )
}
