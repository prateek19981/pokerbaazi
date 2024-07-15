import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, CustomImageBackground } from '../../custom-native-components'
import { images } from '@utils'
import { makeStyles } from './open-face-game-type-image.styles'
import { useTheme } from '@theme'
import { getOFCGameTypeImage } from '@constants'

interface IOpenFaceGameTypeImageProps {
  fantasyGroupId: number
  points: string
  scaleDown?: boolean
}

const OpenFaceGameTypeImageComponent = (props: IOpenFaceGameTypeImageProps) => {
  const { fantasyGroupId, points, scaleDown = false } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomImageBackground source={getOFCGameTypeImage(fantasyGroupId)} style={[styles.OFCTypeImage, scaleDown && styles.OFCTypeImageSmall]} contentFit={'cover'} >
      <View style={styles.ContentItemContainerPoints}>
        <View style={styles.ContentValueContainerPoints}>
          <CustomImage style={styles.ContentIconPoints} source={images.image_games_chip} />
          <CustomFastText style={styles.ContentValuePoints}>{points}</CustomFastText>
        </View>
      </View>
    </CustomImageBackground>
  )
}

export const OpenFaceGameTypeImage = memo(OpenFaceGameTypeImageComponent)
