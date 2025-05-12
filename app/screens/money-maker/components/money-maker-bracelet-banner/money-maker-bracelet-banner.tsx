import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomText, CustomView } from '@components'
import React from 'react'
import { styles } from './money-maker-bracelet-banner.styles'

const MoneyMakerBraceletsBanner = ({ QuantityLeft }) => (
  <CustomView style={styles.ContainerWrapper}>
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
          {31 - QuantityLeft} {(31 - QuantityLeft) == 1 ? 'Bracelet Claimed' : 'Bracelets Claimed'}
        </CustomText>
        <CustomText numberOfLines={1} style={styles.SubText}>
          {QuantityLeft} {(QuantityLeft) == 1 ? 'Bracelet To Be Won' : 'Bracelets To Be Won'}
        </CustomText>
      </CustomView>
    </CustomImageBackground>
    <CustomText style={styles.ContainerBottomText}>Play The MoneyMaker today & become a Bracelet winner!</CustomText>
  </CustomView>
)

export default MoneyMakerBraceletsBanner
