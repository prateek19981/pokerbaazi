import React from 'react'
import { makeStyles } from './aic-buying-card.style'
import { colors } from '@theme'
import { CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { getImage } from '@assets'
import { AicPackageType } from '@constants'
import { DATE_FORMAT, getFormattedDate } from '@services'

interface AicBuyingCardProps {
  selectedAicPackage: AicPackageType
  setSelectedAicPackage: FunctionType
  aicPackageList: Array<AicPackageType>
}

interface MembershipCardProps {
  packageData: AicPackageType
  selectedPackageId: number
}

const MembershipCard: React.FC<MembershipCardProps> = (props: MembershipCardProps) => {
  const { packageData, selectedPackageId } = props
  const { packageName, price, discountedPrice, savingPercent, validUpto, isRecommended, packageId } = packageData
  const isSelected = selectedPackageId === packageId
  const styles = makeStyles(colors)
  const gradientColor = [colors.palette.whiteT56, colors.palette.white54]
  const recommendedGradientColor = [colors.palette.goldAE, colors.palette.yellowB8]
  const isPriceDiscounted = price > discountedPrice

  return (
    <CustomView style={isSelected ? styles.CardContainer : styles.CardContainerUnselected}>
      <CustomView style={styles.TopContainer}>
        <CustomView style={styles.CardSubContainer}>
          <CustomView style={styles.LeftContainer}>
            {isPriceDiscounted && (
              <CustomLinearGradient colors={gradientColor} style={styles.DiscountContainer} angle={94} useAngle={true}>
                <CustomText style={styles.DiscountText}>{`SAVE ${savingPercent}%`}</CustomText>
              </CustomLinearGradient>
            )}
            <CustomView>
              <CustomText style={styles.MonthsText}>{packageName}</CustomText>
            </CustomView>
          </CustomView>
          <Icon
            name={isSelected ? 'radio-checked' : 'radio-unchecked'}
            size={24}
            color={isSelected ? colors.palette.yellowB5 : colors.palette.grey373}
          />
        </CustomView>
      </CustomView>
      <CustomView style={styles.CardSubContainerBottom}>
        <CustomView style={styles.PriceContainer}>
          <CustomText style={styles.PriceText}>
            {isPriceDiscounted && <CustomText style={styles.StrikeValue}>{`₹${price}`}</CustomText>}
            {` ₹${discountedPrice}`}
          </CustomText>
        </CustomView>
        <CustomView>
          <CustomText style={styles.ValidText}>{`Valid till ${getFormattedDate(validUpto, DATE_FORMAT.Do_MMM_YYYY_2)}`}</CustomText>
        </CustomView>
      </CustomView>
      {isRecommended && (
        <CustomLinearGradient
          colors={recommendedGradientColor}
          style={styles.RecommededContainer}
          useAngle={true}
          angle={150}
          locations={[0.4886, 0.9908]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <CustomText style={styles.RecommendText}>RECOMMENDED</CustomText>
        </CustomLinearGradient>
      )}
      <CustomImage source={getImage('image_aic_left_lines')} style={styles.CardBg} resizeMode={'stretch'} />
    </CustomView>
  )
}

export const AicBuyingCard: React.FC<AicBuyingCardProps> = (props: AicBuyingCardProps) => {
  const styles = makeStyles(colors)
  const { selectedAicPackage, setSelectedAicPackage, aicPackageList } = props
  return (
    <CustomView style={styles.Container}>
      <CustomImage source={getImage('image_aic_logo')} style={styles.Logo} />
      <CustomText style={styles.HeaderPrimaryText}>Join ALL-IN CLUB</CustomText>
      <CustomText style={styles.HeaderSecondaryText}>Unlock a premium experience</CustomText>
      <CustomText style={styles.JoinText}>{'Boost your savings with exclusive offers\n and benefits'}</CustomText>
      {aicPackageList.map((packageData) => (
        <CustomTouchableOpacity onPress={() => setSelectedAicPackage(packageData)} key={packageData.packageId}>
          <MembershipCard selectedPackageId={selectedAicPackage.packageId} packageData={packageData} />
        </CustomTouchableOpacity>
      ))}
      <CustomImage source={getImage('image_aic_benefits_modal_bg')} style={styles.HeaderBg} resizeMode={'contain'} />
    </CustomView>
  )
}
