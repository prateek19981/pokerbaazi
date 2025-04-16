import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomText, CustomView } from '@components'
import React from 'react'
import { styles } from './money-maker-bracelet-banner.styles'

const MoneyMakerBraceletsBanner = ({ QuantityLeft }) => (
  <CustomImageBackground
    source={getImage('image_the_moneymaker_bracelet_banner_bg')}
    style={styles.Container}
    resizeMode="cover"
    imageStyle={styles.BgImage}
  >
    <CustomView style={styles.Bracelet}>
      <CustomImage source={getImage('image_the_moneymaker_bracelet')} resizeMode={'contain'}  style={styles.BraceletImage}/>
    </CustomView>
    <CustomView style={styles.TextContainer}>
      <CustomText style={styles.TitleText}>
        {QuantityLeft} Bracelets
      </CustomText>
      <CustomText numberOfLines={1} style={styles.SubText}>
        {QuantityLeft == 31 ? 'Awaiting Winners' : 'To be won in MoneyMaker25'}
      </CustomText>
    </CustomView>
  </CustomImageBackground>
)

export default MoneyMakerBraceletsBanner
