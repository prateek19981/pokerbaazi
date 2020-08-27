import React, { forwardRef, memo } from 'react'
import { View, Image } from 'react-native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { styles } from './honors.styles'
import images from './assets/honors.images'
import { colors } from '@theme'

interface Props {
    progressPercents: number
}
const Honors: React.FunctionComponent<Props> = forwardRef((props: Props, ref) => {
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
        { () => <images.star style={styles.starImage} />}
      </AnimatedCircularProgress>
    </View>
  )
})

export default memo(Honors)
