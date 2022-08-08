import { TextInput, View } from 'react-native'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useEffect } from 'react'
import { styles } from './table-rank-paid-places.styles'
import { CustomImage, CustomImageBackground } from '@components'
import { images } from '@utils'
import { TableRankAndPaidPlacesProps, TableRankAndPaidPlacesRef } from './table-rank-paid-places.props'

export const TableRankAndPaidPlaces: React.FunctionComponent<any> = forwardRef((
  props: TableRankAndPaidPlacesProps,
  ref: Ref<TableRankAndPaidPlacesRef>,
) => {
  const rankRef = useRef(null)
  const rankTextRef = useRef<TextInput>(null)
  const rankValueRef = useRef<TextInput>(null)
  const paidPlacesRef = useRef<TextInput>(null)
  const promotionNameRef = useRef<TextInput>(null)

  useEffect(() => {
    rankRef.current.setNativeProps({ display: 'none' })
  }, [])

  const setLeaderboardData = useRef((leaderboardData) => {
    const { userRank, paidPlaces, promotionName, userSeated } = leaderboardData || {}
    if (userRank && userSeated) {
      rankTextRef.current.setNativeProps({ text: `Rank` })
      rankValueRef.current.setNativeProps({ text: `${userRank}` })
      promotionNameRef.current.setNativeProps({ text: `${promotionName.toUpperCase() || ''}` })
      rankRef.current.setNativeProps({ display: 'flex' })
    } else {
      rankRef.current.setNativeProps({ display: 'none' })
    }
    if (paidPlaces) {
      paidPlacesRef.current.setNativeProps({ display: 'flex' })
      paidPlacesRef.current.setNativeProps({ text: ` | ${paidPlaces} Paid` })
    } else {
      paidPlacesRef.current.setNativeProps({ display: 'none' })
    }
  }).current

  useImperativeHandle(ref, () => ({ setLeaderboardData }))

  return (
    <View style={styles.Center} ref={rankRef}>
      <CustomImageBackground style={styles.CashRoyaleBackground} source={images['image_promotion_type_background']}>
        <TextInput ref={promotionNameRef} style={styles.promotionName} editable={false} underlineColorAndroid={null} />
      </CustomImageBackground>
      <View style={styles.RankAndTotalPaid}>
        <TextInput ref={rankTextRef} style={styles.RankAndTotalPaidText} editable={false} underlineColorAndroid={null} />
        <CustomImage style={styles.RankIcon} source={images['show_rank']} resizeMode={'contain'} />
        <TextInput ref={rankValueRef} style={styles.Rank} editable={false} underlineColorAndroid={null} />
        <TextInput ref={paidPlacesRef} style={styles.RankAndTotalPaidText} editable={false} underlineColorAndroid={null} />
      </View>
    </View>
  )
})
