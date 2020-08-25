import React, { forwardRef, memo } from 'react'
import { View, Image } from 'react-native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { styles } from './progress-circle.styles'
import images from './assets'
import { colors } from '@theme'

interface Props {
    progressPercents: number
}
const ProgressCircle: React.FunctionComponent<Props> = forwardRef((props: Props, ref) => {
  const {
    progressPercents
  } = props
  return (
    <View style={styles.progressContainer}>
      <AnimatedCircularProgress
        rotation={0}
        size={40}
        width={2}
        fill={progressPercents}
        tintColor={colors.palette.yellowPC}
        backgroundColor={colors.palette.black1A}
      >
        { () => <Image resizeMode={'contain'} style={styles.starImage} source={images.star} />}
      </AnimatedCircularProgress>
    </View>
  )
})

export default memo(ProgressCircle)
