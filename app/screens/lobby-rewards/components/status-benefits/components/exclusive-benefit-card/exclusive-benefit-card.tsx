import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { styles } from './exclusive-benefit-card.styles'
import { BenefitsCarousel } from './components/benefits-carousel/benefits-carousel'
import { CustomText } from '@components'

const blackStatusBenefits = [
  {
    imgSrc: require('../../assets/banner-1-benefits.webp'),
  },
  {
    imgSrc: require('../../assets/banner-1-benefits.webp'),
  },
  {
    imgSrc: require('../../assets/banner-1-benefits.webp'),
  },
]

export interface ExclusiveBenifitProps {
  benefits: any
}

export const ExclusiveBenefitsCard: React.FunctionComponent<ExclusiveBenifitProps> = (props) => {
  const { benefits } = props

  const [exclusiveBenefits, setExclusiveBenefits] = useState([])

  useEffect(() => {
    if (benefits) {
      const tempExclusiveBenefits = benefits.map(item => {
        return {
          "imgSrc": {
            uri: item.image2x
          }
        }
      })
      setExclusiveBenefits(tempExclusiveBenefits)
    }
  }, [benefits])

  return (
    <View style={styles.ExclusiveBenefitsCardContainer}>
      <CustomText style={styles.ExclusiveBenefitsText1}>EXCLUSIVE BENEFITS</CustomText>
      <CustomText style={styles.ExclusiveBenefitsText2}>The best in class benefits.</CustomText>
      <View style={styles.BenefitsCaruselContainer}>
        <BenefitsCarousel carouselData={ exclusiveBenefits && exclusiveBenefits.length ? exclusiveBenefits : blackStatusBenefits} />
      </View>
    </View>
  )
}
