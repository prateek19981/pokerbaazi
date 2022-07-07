import { TextInput, View } from 'react-native'
import React, { MutableRefObject } from 'react'
import { styles } from './table-rank-paid-places.styles'
import { CustomImage, CustomImageBackground } from '@components'
import { images } from '@utils'

interface TableRankAndPaidPlacesProps {
  rankRef: MutableRefObject<TextInput>
  rankTextRef: MutableRefObject<TextInput>
  rankValueRef: MutableRefObject<TextInput>
  paidPlacesRef: MutableRefObject<TextInput>
  promotionTypeRef: MutableRefObject<TextInput>
}

export const TableRankAndPaidPlaces: React.FunctionComponent<TableRankAndPaidPlacesProps> = ( props ) => {
   const { rankRef, promotionTypeRef, rankTextRef, rankValueRef, paidPlacesRef } = props

   return (
      <View style={styles.Center} ref={rankRef}>
         <CustomImageBackground style={styles.CashRoyaleBackground} source={images['image_promotion_type_background']}>
            <TextInput ref={promotionTypeRef} style={styles.PromotionType} />
         </CustomImageBackground>
         <View style={styles.RankAndTotalPaid}>
            <TextInput ref={rankTextRef} style={styles.RankAndTotalPaidText} />
            <CustomImage style={styles.RankIcon} source={images['show_rank']} resizeMode={'contain'} />
            <TextInput ref={rankValueRef} style={styles.Rank} />
            <TextInput ref={paidPlacesRef} style={styles.RankAndTotalPaidText} />
         </View>
      </View>
   )
}
