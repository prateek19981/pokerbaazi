import React, { useState } from 'react'
import Collapsible from 'react-native-collapsible'

import { CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { round } from 'lodash'

import { makeStyles } from './deposit-dynamic-breakup.styles'
import { getImage, SVGS } from '@assets'

export const DepositDynamicBreakup = ({ amount: walletAmount, gstRate, gstRefundRate, gatewayFee = {}, paymentMode, userGstCollectionRate, onInfoIconPress, deductGstInTwoParts, selectedAicPackage, isAicMembershipAdded }: any) => {

  const { feeRate, discFeeRate, maxCap } = gatewayFee || {}

  const currencySymbol = '₹'
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [collapsed, setCollapsed] = useState(true)
  const store = useStores()

  const amount = (+walletAmount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0))

  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  let gstToBePaid = +((amount * gstRate) / (100 + gstRate))
  if (deductGstInTwoParts) {
    gstToBePaid = round(round(gstToBePaid / 2, 2) * 2, 2)
  } else {
    gstToBePaid = round(gstToBePaid, 2)
  }
  const gstToBeRefunded = round(+((gstToBePaid * gstRefundRate) / 100), 2)
  const gstBorneByUser = userGstCollectionRate ? round(+((amount * userGstCollectionRate) / (100 + gstRate)), 2) : 0
  const gstRefundedByUs = userGstCollectionRate ? round(+(gstToBePaid - gstBorneByUser), 2) : gstToBePaid
  const amountYouWillGet = +(amount - (userGstCollectionRate ? gstBorneByUser : (gstToBePaid - gstToBeRefunded))).toFixed(2)
  const amountYouShouldGet = +(amount - gstToBePaid).toFixed(2)

  const processingFeeToBePaid = round(+((amount * feeRate) / 100), 2)
  const processingFeeActuallyPaid = round(+((amount * discFeeRate) / 100), 2)
  const totalProcessingFee = processingFeeActuallyPaid
  const totalProcessingFeeToBePaid = processingFeeToBePaid
  const gradientAicColors = [colors.palette.whitebrown54, colors.palette.white54]

  const gstNoteColors = !userGstCollectionRate
    ? (isDark ? ['rgba(0, 186, 242, 0.16)', 'rgba(32, 142, 247, 0.00)'] : ['rgba(0, 186, 242, 0.06)', 'rgba(32, 142, 247, 0.00)'])
    : (isDark ? ['rgba(242, 118, 24, 0.16)', 'rgba(242, 118, 24, 0.16)'] : ['rgba(242, 118, 24, 0.08)', 'rgba(242, 118, 24, 0.00)'])

  return (
    <CustomView>
      <CustomView style={styles.SpaceBetweenRow}>
        <CustomView style={styles.Row}>
          {userGstCollectionRate && collapsed
            ? <>
              <CustomText style={styles.GstApplicableHeading}>You Will Get</CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
              </CustomView>
              <CustomText style={styles.GstApplicableHeading}>-</CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
              </CustomView>
              {(!!userGstCollectionRate && userGstCollectionRate < gstRate) && (<>
                <CustomText style={styles.GstApplicableHeading}>+</CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
                </CustomView>
              </>)}
            </>
            : <><CustomText style={styles.AmountAddedText}>{'Add to PB Wallet'}</CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
              </CustomView>
            </>}
          <CustomTouchableOpacity style={styles.ChevronIconContainer} onPress={() => {
            trackEventCleverTap(TRACK_EVENTS.DEPOSIT_REQUEST_CLICK, store.AuthStore)
            setCollapsed(!collapsed)
          }}>
            <Icon name={'play'} size={6} color={isDark ? colors.palette.white : colors.palette.black00} style={collapsed ? styles.ChevronUpIcon : styles.ChevronDownIcon} />
          </CustomTouchableOpacity>
        </CustomView>
        <CustomText style={styles.Amount}>{currencySymbol}{userGstCollectionRate && collapsed ? amountYouWillGet : amount}</CustomText>
      </CustomView>
      {<Collapsible collapsed={!collapsed}>
        <CustomTouchableOpacity activeOpacity={1} onPress={() => {
          if (userGstCollectionRate && userGstCollectionRate < gstRate) {
            setCollapsed(!collapsed)
          }
        }}>
          <CustomLinearGradient colors={gstNoteColors} angle={180} style={styles.Gst100PercentContainer}>
            {userGstCollectionRate
              ? <SVGS.CoinIcon width={14} height={14} />
              : <SVGS.CelebrationIcon width={22} height={21} />}
            <CustomText style={styles.Gst100PercentText}>{userGstCollectionRate ? `${userGstCollectionRate}% of GST levied. Tap to see break down.` : 'Get 100% of requested amount as Deposit Balance'}</CustomText>
          </CustomLinearGradient>
        </CustomTouchableOpacity>
      </Collapsible>}
      <Collapsible collapsed={collapsed}>
        <CustomView style={styles.DepositContainer}>
          <CustomView style={styles.DepositRequestedContainer}>
            <CustomView style={styles.Row}>
              <CustomText style={styles.GstApplicableHeading}>
                GST Applicable
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
              </CustomView>
              <CustomView style={styles.FlexGap} />
              <CustomText style={styles.GstApplicable}>
                {currencySymbol}
                {gstToBePaid}
              </CustomText>
            </CustomView>
            <CustomText style={styles.SubText}>{`@${gstRate}% on all Deposits`}</CustomText>
          </CustomView>

          {!!userGstCollectionRate && userGstCollectionRate < gstRate && <>
            <CustomView style={styles.DepositRequestedContainer}>
              <CustomView style={styles.Row}>
                <SVGS.CaretRight style={styles.CaretRight} />
                <CustomText style={styles.GstApplicableHeading}>
                  GST paid by you
                </CustomText>
                <CustomView style={styles.FlexGap} />
                <CustomText style={styles.GstApplicable}>
                  {currencySymbol}
                  {gstBorneByUser}
                </CustomText>
              </CustomView>
            </CustomView>

            <CustomView style={styles.DepositRequestedContainer}>
              <CustomView style={styles.Row}>
                <SVGS.CaretRight style={styles.CaretRight} />
                <CustomText style={styles.GstApplicaoleHeading}>
                  GST paid by PokerBaazi
                </CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
                </CustomView>
                <CustomView style={styles.FlexGap} />
                <CustomText style={styles.LimitedOffer}>
                  {currencySymbol}
                  {gstRefundedByUs}
                </CustomText>
              </CustomView>
              <CustomText style={[styles.SubText, styles.CaretRightDiff]}>{'Credited to your Deposit balance'}</CustomText>
            </CustomView>
          </>}

          {!userGstCollectionRate && <CustomView style={styles.DepositRequestedContainer}>
            <CustomView style={styles.Row}>
              <CustomText style={styles.GstApplicableHeading}>
                Discount
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
              </CustomView>
              <CustomView style={styles.FlexGap} />
              <CustomText numberOfLines={1} style={styles.LimitedOffer}>
                {currencySymbol}
                {gstToBeRefunded}
              </CustomText>
            </CustomView>
            <CustomText style={styles.SubText}>{'credited to your Deposit Balance'}</CustomText>
          </CustomView>}

          {isAicMembershipAdded && <CustomView style={styles.DepositRequestedContainer}>
            <CustomView style={styles.Row}>
              <CustomText style={styles.GstApplicableHeading}>
                ALL-IN CLUB Membership Amount
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>D</CustomText>
              </CustomView>
              <CustomView style={styles.FlexGap} />
              <CustomText numberOfLines={1} style={styles.GstApplicable}>
                {currencySymbol}
                {selectedAicPackage?.discountedPrice}
              </CustomText>
            </CustomView>
            <CustomText style={styles.SubText}>{`${selectedAicPackage.packageName} membership`}</CustomText>
          </CustomView>}

          <CustomLinearGradient colors={isDark ? ['rgba(0, 169, 75, 0.15)', 'rgba(32, 142, 247, 0.00)'] : isAicMembershipAdded ? gradientAicColors : [colors.palette.green00A, colors.palette.green2080]} angle={isAicMembershipAdded ? 94 : isDark ? 180 : 0} style={styles.GreenGradientContainer} useAngle={true}>
            <CustomView style={styles.LimitedOfferContainer}>
              <CustomView>
                <CustomText style={styles.GstApplicableHeading}>You Will Get</CustomText>
                <CustomView style={[styles.LimitedOfferContainer, styles.MarginTop4]}>
                  <CustomView style={[styles.TaxComputationIndex, styles.MarginLeft0]}>
                    <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
                  </CustomView>
                  <CustomText style={styles.GstApplicableHeading}>-</CustomText>
                  <CustomView style={styles.TaxComputationIndex}>
                    <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
                  </CustomView>
                  {((!!userGstCollectionRate && userGstCollectionRate < gstRate) || !userGstCollectionRate) && (<>
                    <CustomText style={styles.GstApplicableHeading}>+</CustomText>
                    <CustomView style={styles.TaxComputationIndex}>
                      <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
                    </CustomView>
                  </>)}
                  {(isAicMembershipAdded) && (<>
                    <CustomText style={styles.GstApplicableHeading}>-</CustomText>
                    <CustomView style={styles.TaxComputationIndex}>
                      <CustomText style={styles.TaxComputationIndexText}>D</CustomText>
                    </CustomView>
                  </>)}
                </CustomView>
              </CustomView>
              <CustomView style={styles.FlexGap} />
              {isAicMembershipAdded
                ? (
                  <CustomView style={styles.AicLogoContainer}>
                    {!!walletAmount && (
                      <CustomText>
                        {currencySymbol}
                        {walletAmount}
                        {' + '}
                      </CustomText>
                    )}
                    <CustomImage source={getImage('image_aic_logo')} style={styles.AicIcon} />
                    <CustomText style={styles.AicText}>
                      ALL-IN <CustomText>CLUB</CustomText>
                    </CustomText>
                  </CustomView>
                )
                : (
                  <>
                    {amountYouShouldGet < amountYouWillGet && (
                      <CustomText numberOfLines={1} style={styles.GstApplicableActual}>
                        {currencySymbol}
                        {amountYouShouldGet}
                      </CustomText>
                    )}
                    <CustomText style={styles.AmountYouWillGet}>
                      {' '}
                      {currencySymbol}
                      {amountYouWillGet}
                    </CustomText>
                  </>
                )}
            </CustomView>
          </CustomLinearGradient>

          <CustomView style={styles.GreyLine} />

          <CustomView style={styles.ProcessingFeeContiainer}>
            <CustomView style={styles.Row}>
              <CustomText style={styles.ProcessingFeesHeading}>{`Processing Fee${paymentMode ? '' : ' (Incl. of GST)'}`}</CustomText>
              <CustomTouchableOpacity hitSlop={hitSlop} style={styles.InfoIconContainer} onPress={onInfoIconPress}>
                <SVGS.Info />
              </CustomTouchableOpacity>
              {!!paymentMode && <>
                <CustomView style={styles.FlexGap} />
                {totalProcessingFeeToBePaid && totalProcessingFeeToBePaid > totalProcessingFee && totalProcessingFee < maxCap
                  ? <CustomText style={styles.ProcessingFeesActual}>
                    +{currencySymbol}
                    {totalProcessingFeeToBePaid > maxCap ? maxCap : totalProcessingFeeToBePaid}{''}
                  </CustomText>
                  : null}
                {
                  totalProcessingFee
                    ? <CustomText style={styles.ProcessingFees}>
                      +{currencySymbol}
                      {totalProcessingFee > maxCap ? maxCap : totalProcessingFee}
                    </CustomText>
                    : <CustomText style={styles.FreeText}>FREE</CustomText> }</>
              }
            </CustomView>
            <CustomText style={styles.ProcessingFeeNote}>{paymentMode ? 'Incl. of GST' : 'Processing fee is based on payment method'}</CustomText>
          </CustomView>
        </CustomView>
      </Collapsible>
    </CustomView>
  )
}
