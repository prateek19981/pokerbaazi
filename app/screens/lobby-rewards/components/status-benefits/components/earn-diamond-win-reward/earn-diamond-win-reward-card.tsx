import React, { useState, useEffect } from 'react'
import { View } from 'react-native'

import { CustomSvg } from '@utils'
import { CardView, CustomText } from '@components'
import { RewardsCarousel } from './components/rewards-carousel/rewards-carousel'

import { styles } from './earn-diamond-win-reward-card.styles'

interface FeatureProductProps {
  featureProducts: any,
  onClaim: (modalData, modalType) => void
}

export const EarnDiamondWinRewardCard: React.FunctionComponent<FeatureProductProps> = (props) => {

  const { featureProducts, onClaim } = props
  const [productData, setProductData] = useState([])

  const formatProductData = (data) => {
    const tempProductData = data.map(item => {
      const {
        backgroundImage3x,
        title,
        subTitle,
        titleTextColor,
        subTitleTextColor,
        image3x,
        diamondsRequired,
        diamondBtnBgColor,
        diamondBtnTextColor
      } = item
      return {
        image3x,
        title,
        subTitle,
        diamondsRequired,
        titleTextColor: `#${titleTextColor}`,
        subTitleTextColor: `#${subTitleTextColor}`,
        diamondBtnBgColor: `#${diamondBtnBgColor}`,
        diamondBtnTextColor: `#${diamondBtnTextColor.replace('#', '')}`,
        backgroundImage3x,
        rewardDeliveryType: 'physical'
      }
    })
    setProductData(tempProductData)
  }

  useEffect(() => {
    if (featureProducts) {
      formatProductData(featureProducts)
    }
  }, [featureProducts])

  return (
    <View style={styles.EarnDiamondWinRewardsContainer}>
      <View style={styles.RowVCenter}>
        <CustomText style={styles.EarnDiamondWinRewardsText1}>EARN DIAMONDS &</CustomText>
        <View style={styles.EarnDiamondWinRewardsGradientContainer}>
          <CustomSvg.Svg height='26' width='123' style={styles.EarnDiamondWinRewardsGradient}>
            <CustomSvg.Defs>
              <CustomSvg.RadialGradient
                id='grad'
                cx='50%'
                cy='50%'
                rx='130%'
                ry='130%'
                fx='50%'
                fy='50%'
                gradientUnits='userSpaceOnUse'
              >
                <CustomSvg.Stop offset='0%' stopColor='#DBDB1F' stopOpacity='1' />
                <CustomSvg.Stop offset='100%' stopColor='#BD0B0B' stopOpacity='1' />
              </CustomSvg.RadialGradient>
            </CustomSvg.Defs>
            <CustomSvg.Rect
              x='0'
              y='0'
              width='123'
              height='26'
              fill='url(#grad)'
            />
          </CustomSvg.Svg>
          <CustomText style={styles.EarnDiamondWinRewardsText2}>WIN REWARDS</CustomText>
        </View>
      </View>
      {
        productData && productData.length
          ? <CardView style={styles.EarnDiamondRewardsCarouselCard}>
            <View style={styles.EarnDiamondRewardsCarouselContainer}>
              <RewardsCarousel carouselData={productData} onClaim={onClaim} />
            </View>
          </CardView>
          : null
      }
    </View>
  )
}
