import React, { useState, useEffect } from 'react'
import { Image, Text, View } from 'react-native'

import { CustomSvg, images } from '@utils'
import { CardView } from '@components'
import { RewardsCarousel } from './components/rewards-carousel/rewards-carousel'

import { styles } from './earn-diamond-win-reward-card.styles'

const rewardsStore = [
  {
    imgSrc: images['image_airpods_reward_icon'],
    colorCodes: {
      color1: '#D050FF',
      color2: '#000000',
    },
    productImage: '',
    productText1: 'Apple Airpods Pro',
    productText2: 'INSTANT WITHDRAWABLE',
    productPoints: '250',
    productText1Color: '#FFFFFF',
    productText2Color: '#E6E6E6',
    rewardsPointsBackgroundColor: '#B545DE',
    productPointsTextColor: '#FDF6FF',
  },
  {
    imgSrc: images['image_white_airpods_reward_icon'],
    colorCodes: {
      color1: '#FFFFFF',
      color2: '#0C3DDF',
    },
    productImage: '',
    productText1: 'Apple Airpods Pro',
    productText2: 'INSTANT WITHDRAWABLE',
    productPoints: '250',
    productText1Color: '#041B67',
    productText2Color: '#4E67BD',
    rewardsPointsBackgroundColor: '#A1B4F3',
    productPointsTextColor: '#041B67',
  },
  {
    imgSrc: images['image_iPhone_reward_icon'],
    colorCodes: {
      color1: '#380BD2',
      color2: '#455300',
    },
    productImage: '',
    productText1: 'Apple Airpods Pro',
    productText2: 'INSTANT WITHDRAWABLE',
    productPoints: '250',
    productText1Color: '#FFFFFF',
    productText2Color: '#E6E6E6',
    rewardsPointsBackgroundColor: '#A1B4F3',
    productPointsTextColor: '#041B67',
  },
]

interface FeatureProductProps {
  featureProducts: any
}

export const EarnDiamondWinRewardCard: React.FunctionComponent<FeatureProductProps> = (props) => {

  const { featureProducts } = props
  const [productData, setProductData] = useState([])

  const formatProductData = (data) => {
    const tempProductData = data.map(item => {
      const {
        backgroundImage2x,
        title,
        subTitle,
        titleTextColor,
        subTitleTextColor,
        image2x,
        diamondsRequired,
        diamondBtnBgColor,
        diamondBtnTextColor
      } = item
      return {
        imgSrc: { uri: image2x },
        colorCodes: {
          color1: '#380BD2',
          color2: '#455300',
        },
        productImage: '',
        productText1: title,
        productText2: subTitle,
        productPoints: diamondsRequired,
        productText1Color: `#${titleTextColor}`,
        productText2Color: `#${subTitleTextColor}`,
        rewardsPointsBackgroundColor: '#A1B4F3',
        productPointsTextColor: '#041B67',
        backgroundImage: backgroundImage2x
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
        <Text style={styles.EarnDiamondWinRewardsText1}>EARN DIAMONDS &</Text>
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
          <Text style={styles.EarnDiamondWinRewardsText2}>WIN REWARDS</Text>
        </View>
      </View>
      {
        productData && productData.length
          ? <CardView style={styles.EarnDiamondRewardsCaruselCard}>
            <View style={styles.EarnDiamondRewardsCaruselContainer}>
              <RewardsCarousel carouselData={productData} />
            </View>
          </CardView>
          : null
      }
    </View>
  )
}
