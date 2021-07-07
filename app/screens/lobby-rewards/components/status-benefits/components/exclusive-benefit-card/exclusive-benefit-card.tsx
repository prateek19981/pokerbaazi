import React, { useEffect } from 'react'
import { Text, View } from 'react-native'

import { styles } from './exclusive-benefit-card.styles'
import { BenefitsCarousel } from './components/benefits-carousel/benefits-carousel'

const blackStatusBenefits = [
  {
    imgSrc: require('../../assets/banner-1-benefits.png'),
  },
  {
    imgSrc: require('../../assets/banner-1-benefits.png'),
  },
  {
    imgSrc: require('../../assets/banner-1-benefits.png'),
  },
]

export interface ExclusiveBenifitProps {
  benefits: any
}

export const ExclusiveBenefitsCard: React.FunctionComponent<ExclusiveBenifitProps> = (props) => {
  const { benefits } = props

  useEffect(() => {
    if (benefits) {
      // , props && props.exclusiveBenifits ? props.exclusiveBenifits.map(item => {return {imgSrc: item.image_2x}}): []
      // console.log(" ======> ", exclusiveBenifits.map(item => { return { "imgSrc": item.image_2x } }))
      // console.log(" blackStatusBenefits ==>  ", blackStatusBenefits)

    }
  }, [benefits])

  return (
    <View style={styles.ExclusiveBenefitsCardContainer}>
      <Text style={styles.ExclusiveBenefitsText1}>EXCLUSIVE BENEFITS</Text>
      <Text style={styles.ExclusiveBenefitsText2}>The best in class benefits.</Text>
      <View style={styles.BenefitsCaruselContainer}>
        <BenefitsCarousel
          caruselData={ blackStatusBenefits}
        />
      </View>
    </View>
  )
}
