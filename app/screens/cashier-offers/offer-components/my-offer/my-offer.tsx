import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, Keyboard, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './offer.styles'

import { useStores } from '@models'
import { CardView, GenericErrorLottie, LoadProgress } from '@components'
import { colors, fonts, Icon } from '@theme'
import { Button } from 'react-native-elements'
import { Tooltip } from '../../../../components/tooltip/tooltip'
import { images, validate } from '@utils'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import moment from 'moment'
import { translate } from '../../../../i18n'

export interface MyOfferScreenProps {
  route: any
}

const customProps = {
  dropDownHeight: 86,
  dropDownWidth: 140,
}

const ITEM_HEIGHT = 121

export const MYOffersList: React.FunctionComponent<MyOfferScreenProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [refreshing, setRefreshing] = useState(false)
  const [active, setActive] = useState(false)
  const { getPromoCodes, promoCards } = rootStore.PromoCardStore
  const { updateAppliedDepositCode, appliedDepositCode, updateMinDepositForApplyiedCode } = rootStore.PaymentStore
  const { personalInformation } = rootStore.UserStore
  const promoData = promoCards.map((item) => item)
  const [isFetching, setIsFetching] = useState(false)
  const [isPromoCodesLoading, setIsPromoCodesLoading] = useState(true)

  useEffect(() => {
    if (!active && isFocused) {
      // reset()
      setIsPromoCodesLoading(true)
      getPromoCodes('My Offers', 'my_offers', true)
      setIsPromoCodesLoading(false)
      setActive(true)
    }
  }, [isFocused])

  const onRefresh = async () => {
    // if (!isPromoCodesLoading) {
    setRefreshing(true)
    await getPromoCodes('My Offers', 'my_offers', true)
    setRefreshing(false)
    // }
  }

  const applyForCoupan = (coupan) => {
    updateMinDepositForApplyiedCode(coupan.minDeposit)
    updateAppliedDepositCode(coupan.code)
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash', { coupanApplied: true })
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  const renderItem = useCallback((item, index) => {
    const [skip, tableNumber] = typeof item.id === 'string' ? item.id.split('#') : [0, 0]
    const isCodeApplied = item.isApplied === true || item.code === appliedDepositCode
    const renderPopover = () =>
      (item.isApplied === true || item.isExpired === true) ? null : (
        <View style={styles.DropDownContentContainer}>
          <View style={styles.DropDownItem1}>
            <Text style={styles.DropDownText1}>Min Deposit</Text>
            <Text style={styles.DropDownText1}>Coins Criteria</Text>
            <Text style={styles.DropDownText1}>Expiry</Text>
            {moment(item.expireOn).format('yyyy') !== '2099' ? <Text style={{ fontSize: 8 }}/> : null}
          </View>
          <View style={styles.DropDownItem3}>
            <Text style={styles.DropDownText2}>{'\u20B9'}{item.minDeposit}</Text>
            <Text style={styles.DropDownText2}>{item.coinCriteria}</Text>
            {moment(item.expireOn).format('yyyy') !== '2099'
              ? <>
                <Text style={styles.DropDownText2}>{moment(item.expireOn).format('MMM D, yyyy')}</Text>
                <Text style={styles.DropDownText2}>{moment(item.expireOn).format('h A')}</Text>
              </>
              : <Text style={styles.DropDownText2}> N/A </Text>
            }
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
            <View style={styles.CouponCodeContainer}>
              <Tooltip
                skipAndroidStatusBar={true}
                pointerColor={colors.palette.white}
                containerStyle={styles.DropDownContainer}
                backgroundColor={colors.palette.white}
                overlayColor={colors.palette.transparent}
                popover={renderPopover()}
                height={moment(item.expireOn).format('yyyy') !== '2099' ? customProps.dropDownHeight : 70}
                width={customProps.dropDownWidth}
                toggleOnPress={!(item.isApplied || item.isExpired)}
              >
                <View style={styles.CouponCode}>
                  <Text style={styles.TextMinion}>{item.code}</Text>
                  <Icon name={'info-icon-big'} size={14} style={{ marginLeft: 6 }} color={colors.palette.greyA2} />
                </View>
              </Tooltip>
            </View>
            <View style={styles.BonusDetail}>
              <View style={styles.DescriptionBox}>
                <Text style={styles.BonusDetailText}>{item.description}</Text>
              </View>
              <View style={styles.ButtonView}>
                <Button
                  disabled={isCodeApplied}
                  disabledStyle={styles.DisableStyle}
                  disabledTitleStyle={styles.DisableText}
                  title={isCodeApplied ? 'APPLIED' : 'APPLY'}
                  type={'outline'}
                  titleStyle={{
                    ...styles.ApplyButtonText,
                    color: isCodeApplied ? colors.palette.green5F : colors.palette.black00,
                  }}
                  buttonStyle={{
                    ...styles.ApplyButton,
                    borderColor: isCodeApplied ? colors.palette.green5F : colors.palette.black00,
                  }}
                  onPress={() => applyForCoupan(item)}
                />
              </View>
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [appliedDepositCode])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noMyOffers`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.Container}>
      {isPromoCodesLoading && !refreshing ? (
        <LoadProgress visible={true} />
      ) : (
        <FlatList
          // data={tableList.slice()}
          onRefresh={onRefresh}
          refreshing={refreshing}
          data={promoData}
          renderItem={({ item, index }) => renderItem(item, index)}
          keyExtractor={(item, index) => String(index)}
          contentContainerStyle={styles.FlatListContentContainer}
          getItemLayout={getItemLayout}
          ListEmptyComponent={listEmptyComponent}
        />

      )
      }
    </View>
  )
})
