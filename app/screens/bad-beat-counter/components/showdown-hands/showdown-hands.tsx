import { FunctionComponent, useEffect, useMemo } from 'react'
import { View } from 'react-native'
import React, { observer } from 'mobx-react-lite'
import { styles } from './showdown-hands.styles'
import { CustomImageBackground, CustomText, ReanimatedCustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import Animated from 'react-native-reanimated'
import { useStores } from '@models'
import { TEXT_SIZE_THRESHOLD } from '@constants'

interface BadBeatShowdownHandsProps {
  handleContinueAnimation?: () => void
}

export const BadBeatShowdownHands: FunctionComponent<BadBeatShowdownHandsProps> = observer((props) => {
  const store = useStores()
  const { totalShowdownHands, badBeatCommonModalVisibility } = store.BadBeatCounterStore

  const { handleContinueAnimation } = props

  const rotateStyle = useMemo(() => {
    return {
      opacity: !badBeatCommonModalVisibility.visible ? 1 : 0,
    }
  }, [badBeatCommonModalVisibility.visible])

  const zoomInStyle = useMemo(() => {
    return {
      transform: [{ scale: !badBeatCommonModalVisibility.visible ? 1 : 0 }],
    }
  }, [badBeatCommonModalVisibility])

  const textStyle = useMemo(() => {
    return {
      opacity: !badBeatCommonModalVisibility.visible ? 1 : 0,
    }
  }, [badBeatCommonModalVisibility.visible])

  const numberOfShowdownTextStyle = useMemo(() => {
    return {
      opacity: !badBeatCommonModalVisibility.visible ? 1 : 0,
    }
  }, [badBeatCommonModalVisibility.visible])

  useEffect(() => {
    if (!badBeatCommonModalVisibility.visible) {
      handleContinueAnimation?.()
    }
  }, [badBeatCommonModalVisibility])

  return (
      <View style={styles.Container} testID="showdown_hands">
        <CustomImageBackground style={styles.ImgBackgroundPattern} resizeMode={'cover'} source={images['image_background_pattern']} />
        <View style={styles.ShowDownHandsContainer}>
          <Animated.View style={zoomInStyle}>
            <ReanimatedCustomImage style={[styles.TotalHands, rotateStyle]} source={images['image_total_hands_circle']} />
            <Animated.View style={[styles.ShowdownTextContainer, numberOfShowdownTextStyle]}>
              <CustomText style={totalShowdownHands > TEXT_SIZE_THRESHOLD ? [styles.NumOfShowdowns, styles.ShowDownHandsSmallFontSize] : [styles.NumOfShowdowns, styles.ShowDownHandsFontSize]}>{convertNumberToCommasKLC(totalShowdownHands, false, false, false, true)}</CustomText>
            </Animated.View>
          </Animated.View>
          <Animated.View style={[styles.Flex, textStyle]}>
            <CustomText style={styles.ShowdownHandText}>{translate('badBeatCounter.showdownCounter')}</CustomText>
            <CustomText style={styles.Description}>{translate('badBeatCounter.showdownHandsDescription')}</CustomText>
          </Animated.View>
        </View>
      </View>
  )
})
