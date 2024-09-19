import { getImage } from '@assets'
import { CustomFastText, CustomImage, CustomView } from '@components'
import React from 'react'
import { styles } from './tips-section.styles'
import { RESPONSIBLE_TIPS_CONTENT } from '@constants'
interface TipsBlock {
  image: string
  title: string
  description: string
  index: number
}
const TipsBlock: React.FC<TipsBlock> = (props: TipsBlock) => {
  const { image, title, description, index } = props

  return (
    <CustomView style={[styles.BlockContainer, index === RESPONSIBLE_TIPS_CONTENT.length - 1 && styles.BottomBorder0]}>
      <CustomImage source={getImage(image)} style={styles.Icon} />
      <CustomView style={styles.TextContainer}>
        <CustomFastText style={styles.Title}>{title}</CustomFastText>
        <CustomFastText style={styles.Desc}>{description}</CustomFastText>
      </CustomView>
    </CustomView>
  )
}
export const TipsSection: React.FC = () => {
  const tipsData = RESPONSIBLE_TIPS_CONTENT
  return (
    <CustomView style={styles.Container}>
      <CustomFastText style={styles.Heading}>Tips for Responsible Gaming</CustomFastText>
      {tipsData.map((item, index) => (
        <TipsBlock title={item.title} description={item.detail} image={item.image} key={item.id} index={index} />
      ))}
    </CustomView>
  )
}
