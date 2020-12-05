import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, Image, Keyboard, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './offer.styles'

import { useStores } from '@models'
import { CardView, LoadProgress } from '@components'
import { colors, fonts, Icon } from '@theme'
import { Button, Tooltip } from 'react-native-elements'
import { validate } from '@utils'
import { useIsFocused, useNavigation } from '@react-navigation/native'

export interface MyOfferScreenProps {
  route: any
}

const customProps = {
  dropDownHeight: 70,
  dropDownWidth: 160,
}

export const MYOffersList: React.FunctionComponent<MyOfferScreenProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const { getPromoCodes, promoCards, isAllPromoCodesLoading } = rootStore.PromoCardStore
  const promoData = promoCards.map((item) => item)

  useEffect(() => {
    if (isFocused) {
      // reset()
      getPromoCodes('My Offers', 'my_offers', true)
    }
  }, [isFocused])

  const applyForCoupan = (coupan) => {
    navigation.navigate('CashierAddCash', {
      coupanText: coupan,
    })
  }

  const renderItem = useCallback((item, index) => {
    const [skip, tableNumber] = typeof item.id === 'string' ? item.id.split('#') : [0, 0]

    const renderPopover = () =>
      item.isApplied === true || item.isExpired === true ? null : (
        <View style={styles.DropDownContentContainer}>
          <View style={styles.DropDownItem}>
            <Text style={styles.DropDownText1}>Min Deposit</Text>
            <Text style={styles.DropDownText2}>{item.minDeposit}</Text>
          </View>
          <View style={styles.DropDownItem}>
            <Text style={styles.DropDownText1}>Coins Criteria</Text>
            <Text style={styles.DropDownText2}>{item.coinCriteria}</Text>
          </View>
          <View style={styles.DropDownItem}>
            <Text style={styles.DropDownText1}>Expiry</Text>
            <Text style={styles.DropDownText2} numberOfLines={2}>{item.expireOn}</Text>
          </View>
        </View>
      )

    return (
      <View style={styles.ItemContainer}>
        <CardView>
          <View style={styles.SecondCardContainer}>
            {item.couponTag === 'FEATURED' || item.couponTag === 'SPECIAL' || !(item.couponTag === '') ? (
              <View
                style={[
                  styles.RegistrationTextContainer,
                  { backgroundColor: item.couponTag === 'FEATURED' ? colors.palette.blue01 : colors.palette.red45 },
                ]}
              >
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.palette.white,
                  }}
                >
                  {item.couponTag}
                </Text>
              </View>
            ) : null}
            <View style={styles.CouponCode}>
              <Text style={styles.TextMinion}>{item.code}</Text>
              <Tooltip
                pointerColor={colors.palette.white}
                containerStyle={styles.DropDownContainer}
                backgroundColor={colors.palette.white}
                overlayColor={colors.palette.transparent}
                popover={renderPopover()}
                height={customProps.dropDownHeight}
                width={customProps.dropDownWidth}
                toggleOnPress={!(item.isApplied || item.isExpired)}
              >
                <Icon name={'info-icon-big'} size={13} style={{ marginLeft: 6 }} />
              </Tooltip>
            </View>
            <View style={styles.BonusDetail}>
              <View style={{ width: '65%', marginRight: '5%', paddingLeft: '2%' }}>
                <Text style={styles.BonusDetailText}>{item.description}</Text>
              </View>
              <View style={{ width: '30%' }}>
                <Button
                  title={item.isApplied === true ? 'APPLIED' : 'APPLY'}
                  type={'outline'}
                  titleStyle={{
                    fontFamily: fonts.medium,
                    color: item.isApplied ? colors.palette.green0F : colors.palette.black00,
                  }}
                  buttonStyle={{
                    marginRight: '7%',
                    borderColor: item.isApplied ? colors.palette.green0F : colors.palette.black00,
                    borderRadius: 4,
                  }}
                  onPress={() => applyForCoupan(item.code)}
                />
              </View>
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [])

  return (
    <View style={styles.Container}>
      {isAllPromoCodesLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <FlatList
          // data={tableList.slice()}
          // onRefresh={() => null}
          data={promoData}
          renderItem={({ item, index }) => renderItem(item, index)}
          keyExtractor={(item, index) => String(index)}
          contentContainerStyle={styles.FlatListContentContainer}
          // ListEmptyComponent={
          //   <View style={styles.EmptyList}>
          //     <Text style={styles.TextCaption}>There is no tables</Text>
          //   </View>
          // }
        />
      )}
    </View>
  )
})
