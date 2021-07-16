import React from 'react'
import { Text, View } from 'react-native'
import { styles } from './offer-list-item.styles'
import moment from 'moment'
import { Button, CardView, Tooltip } from '@components'
import { colors, Icon } from '@theme'

interface OfferListItemProps {
  isApplied: boolean
  code: string
  isExpired: boolean
  expireOn: string
  minDeposit: string
  coinCriteria: string
  couponTag: string
  description: string
  appliedDepositCode: string
  applyForCoupon: (item) => void
}

const customProps = {
  dropDownHeight: 86,
  dropDownWidth: 140,
}

export const OfferListItem: React.FunctionComponent<OfferListItemProps> = (props) => {
  const { isApplied, code, isExpired, expireOn, minDeposit, coinCriteria, couponTag, description, appliedDepositCode, applyForCoupon } = props || {}
  if (!code) return null
  const isCodeApplied = isApplied === true || code === appliedDepositCode
  const renderPopover = () =>
    (isApplied || isExpired) ? null : (
      <View style={styles.DropDownContentContainer}>
        <View style={styles.DropDownItem1}>
          <Text style={styles.DropDownText1}>Min Deposit</Text>
          <Text style={styles.DropDownText1}>Coins Criteria</Text>
          <Text style={styles.DropDownText1}>Expiry</Text>
          {moment(expireOn).format('yyyy') <= '2098' ? <Text style={{ fontSize: 8 }}/> : null}
        </View>
        <View style={styles.DropDownItem3}>
          <Text style={styles.DropDownText2}>{'\u20B9'}{minDeposit}</Text>
          <Text style={styles.DropDownText2}>{coinCriteria}</Text>
          {moment(expireOn).format('yyyy') <= '2098'
            ? <>
              <Text style={styles.DropDownText2}>{moment(expireOn).format('MMM D, yyyy')}</Text>
              <Text style={styles.DropDownText2}>{moment(expireOn).format('hh:mm A')}</Text>
            </>
            : <Text style={styles.DropDownText2}>N/A</Text>
          }
        </View>
      </View>
    )

  return (
    <View style={styles.ItemContainer}>
      <CardView>
        <View style={styles.SecondCardContainer}>
          {['FEATURED', 'SPECIAL', 'MY OFFER'].includes(couponTag) ? (
            <View
              style={[
                styles.RegistrationTextContainer,
                { backgroundColor: couponTag === 'FEATURED' ? colors.palette.blue01 : colors.palette.red45 },
              ]}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: colors.palette.white,
                }}
              >
                {couponTag}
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
              height={moment(expireOn).format('yyyy') <= '2098' ? customProps.dropDownHeight : 70}
              width={customProps.dropDownWidth}
              toggleOnPress={!(isApplied || isExpired)}
            >
              <View style={styles.CouponCode}>
                <Text style={styles.TextMinion}>{code}</Text>
                <Icon name={'info-icon-big'} size={14} style={{ marginLeft: 6 }} color={colors.palette.greyA2} />
              </View>
            </Tooltip>
          </View>
          <View style={styles.BonusDetail}>
            <View style={styles.DescriptionBox}>
              <Text style={styles.BonusDetailText}>{couponTag} {description}</Text>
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
                onPress={() => applyForCoupon({ code, minDeposit })}
              />
            </View>
          </View>
        </View>
      </CardView>
    </View>
  )
}
