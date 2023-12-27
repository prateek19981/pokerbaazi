import React, { FunctionComponent, memo, useMemo } from 'react'
import { View } from 'react-native'
import { RankContainerProps } from './rank-container.props'
import { CustomImage, CustomText } from '@components'
import { styles } from './rank-container.styles'
import { images } from '@utils'

const RankContainerComponent: FunctionComponent<RankContainerProps> = (props) => {
  const { winAmount, ticket, rank } = props

  const rankFontSize = useMemo(() => {
    switch (`${rank}`.length) {
      case 1:
        return 40
      case 2:
        return 30
      case 3:
        return 25
      default:
        return 20
    }
  }, [rank])

  return (
    <View style={[styles.RankContainer, !winAmount && !ticket && styles.BustOutRankContainer]}>
      <CustomImage style={styles.RankBackgroundImage} source={images.image_tournament_bust_out_rank} />
      <CustomText style={[styles.RankText, { fontSize: rankFontSize }]}>{rank}</CustomText>
    </View>
  )
}

export const RankContainer = memo(RankContainerComponent)
