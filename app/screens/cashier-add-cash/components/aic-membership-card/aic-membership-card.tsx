import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { colors } from '@theme'
import React from 'react'
import { makeStyles } from './aic-membership-card.style'
import { getDifferenceInDays } from '@utils'
import { AicPackageType } from '@constants'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
interface CardsProps {
  packageData: AicPackageType
  selectedPackageId: number
  onCardPress: FunctionType
}

const Cards: React.FC<CardsProps> = (props: CardsProps) => {
  const { packageData, selectedPackageId, onCardPress } = props
  const { price, discountedPrice, isRecommended, packageName, packageId } = packageData
  const styles = makeStyles(colors)
  const recommendedGradientColor = [colors.palette.goldAE, colors.palette.yellowB8]
  const isPriceDiscounted = price > discountedPrice
  return (
    <CustomImageBackground
      source={selectedPackageId === packageId ? getImage('image_aic_highlight_border') : null}
      style={[styles.MembershipContainer, selectedPackageId === packageId && styles.MembershipCardSelected]}
      contentFit={'fill'}
    >
      <CustomTouchableOpacity style={styles.MembershipTouchableContainer} onPress={() => onCardPress(packageData)}>
        <CustomText style={styles.MonthText}>{packageName}</CustomText>
        <CustomView style={styles.PriceContainer}>
          <CustomText style={styles.PriceText}>
            {isPriceDiscounted && <CustomText style={styles.StrikeValue}>{`₹${price}`}</CustomText>}
            {` ₹${discountedPrice}`}
          </CustomText>
          <Icon
            name={selectedPackageId === packageId ? 'radio-checked' : 'radio-unchecked'}
            size={14}
            color={selectedPackageId === packageId ? colors.palette.yellowB5 : colors.palette.grey373}
          />
        </CustomView>
      </CustomTouchableOpacity>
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
          <CustomText style={styles.RecommendText}>Recommended</CustomText>
        </CustomLinearGradient>
      )}
    </CustomImageBackground>
  )
}

export const AicMembershipCard: React.FC = observer(() => {
  const store = useStores()
  const styles = makeStyles(colors)
  const { selectedAicPackage, setSelectedAicPackage, isAicMembershipAdded, setIsAicMembershipAdded } = store.PaymentStore
  const { aicMemberData, aicPackageList: aicPackages } = store.AICStore
  const daysLeft = Math.ceil(getDifferenceInDays(aicMemberData?.membershipExpiryDate))

  const onCardPress = (value: AicPackageType): void => {
    setSelectedAicPackage(value)
  }

  return (
    <CustomImageBackground source={getImage('image_aic_card_low_lines_bg')} style={styles.Container} resizeMode="stretch">
      <CustomView style={styles.TopContainer}>
        <CustomView style={styles.TextContainer}>
          <CustomView style={styles.TickContainer}>
            <CustomTouchableOpacity onPress={() => setIsAicMembershipAdded(!isAicMembershipAdded)}>
              <CustomImage
                style={styles.CheckBox}
                source={getImage(isAicMembershipAdded ? 'image_aic_radio_checked' : 'image_aic_radio_unchecked')}
              />
            </CustomTouchableOpacity>
            {daysLeft > 0
              ? (
                <>
                  <CustomText style={styles.SecondaryText}>
                    <CustomText style={styles.BoldText}>{`${daysLeft} days to expire -`}</CustomText>Add
                  </CustomText>
                  <CustomImage source={getImage('image_aic_logo')} style={styles.ImageIconSmall} />
                  <CustomText style={styles.SecondaryText}>
                    <CustomText style={styles.BoldText}> ALL-IN CLUB </CustomText>
                    Membership
                  </CustomText>
                </>
              )
              : (
                <>
                  <CustomImage source={getImage('image_aic_logo')} style={styles.ImageIcon} />
                  <CustomText style={styles.SecondaryText}>
                    <CustomText style={styles.BoldText}>Membership Expired - </CustomText>Renew Now
                  </CustomText>
                </>
              )}
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.BottomContainer}>
        {aicPackages.map((packageData) => (
          <Cards
            key={packageData.packageId}
            packageData={packageData}
            selectedPackageId={selectedAicPackage?.packageId}
            onCardPress={onCardPress}
          />
        ))}
      </CustomView>
    </CustomImageBackground>
  )
})
