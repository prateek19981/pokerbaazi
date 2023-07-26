import React, { Fragment, useRef, useState } from 'react'
import { ActivityIndicator, ActivityIndicatorComponent, View } from 'react-native'
import Collapsible from 'react-native-collapsible';

import { CheckBox, CustomFlashList, CustomImage, CustomScrollView, CustomText, CustomTextInput, CustomTouchableOpacity, Icon, ModalType, SwipeModal } from '@components'
import { Device, FlatList, addCommasToNumber, images, secureMobileNo } from '@utils'
import { fonts, useTheme } from '@theme'
import WithdrawRectangle from '../../assets/withdraw-rectangle.svg'
import CircleIcon from '../../assets/circle-icon.svg'
import NewTagIcon from '../../assets/new-tag-icon.svg'
import VerifiedIcon from '../../assets/verified-icon.svg'
import EditIcon from '../../assets/edit-icon.svg'
import DraggerIcon from '../../assets/dragger-icon.svg'
import ErrorIcon from '../../assets/error-icon.svg'
import InstantWithdrawIcon from '../../assets/instant-withdraw-icon.svg'
import ClockIcon from '../../assets/clock-icon.svg'

import { makeStyles } from './method-selection-modal.styles'
import { WithdrawOtpModal } from '../withdraw-otp-modal';
import { useStores } from '@models';
import { useNavigation } from '@react-navigation/native';
import { observer } from 'mobx-react-lite';

const screenId = 'MethodSelectionModal'

const upiList = ['abchsjcdn@paytm', '4238923909432@sbi', '82493902823@ybl']

function isValid_UPI_ID(upi_Id) {
  // Regex to check valid
  // upi_Id
  let regex = new RegExp(/^[a-zA-Z0-9\\.\\-]{2, 256}\\@[a-zA-Z][a-zA-Z]{2, 64}$/);

  // upi_Id
  // is empty return false

  // Return true if the upi_Id
  // matched the ReGex
  if (regex.test(upi_Id) == true) {
      return "true";
  }
  else {
      return "false";
  }
}


type WithdrawBreakupModalProps = {
  isVisible: boolean
  setIsVisible: (status: boolean) => void
  data: Array<{ [info: string]: string | number }>
  onConfirm: () => void
  netPayAmount: string
  withdrawalAmount: number
  isInstantWithdraw: boolean
  enabled: boolean
  phoneNo: string
  email: string
  onOTPSubmit: FunctionType
  onResend: FunctionType
  onClose: FunctionType
  isIncorrectOtp: boolean
  selectedMethod: string
  setSelectedMethod: FunctionType
}

export const MethodSelectionModal = observer((props: WithdrawBreakupModalProps) => {
  const { isVisible, setIsVisible, data, onConfirm, netPayAmount, withdrawalAmount, isInstantWithdraw } = props
  const { enabled, phoneNo = '', email = '', onOTPSubmit, onResend, isIncorrectOtp, onClose = () => {}, selectedMethod, setSelectedMethod } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores();
  const navigation = useNavigation();

  const { kycRemainingSteps } = store.UserStore
  
  const bankDetails = kycRemainingSteps.docDetails.bankDetails;

  const [isExpandedWithdrawBreakupDetails, setIsExpandedWithdrawBreakupDetails] = useState(true)
  const [isUPIDefault, setIsUPIDefault] = useState(false)
  const [upi, setUpi] = useState('')
  const [isEditingUpi, setIsEditingUpi] = useState(false)

  const closeModal = useRef(() => {
    setIsVisible(false)
  }).current

  const showModal = useRef(() => {
    setIsVisible(true)
  }).current

  const toggleWithdrawBreakupDetails = () => {
    setIsExpandedWithdrawBreakupDetails(!isExpandedWithdrawBreakupDetails);
  }

  const onSelectUPI = () => {
    setSelectedMethod('upi');
    if(!bankDetails.upi){
      setIsEditingUpi(true);
    }
  } 

  const onSelectBank = () => {
    setSelectedMethod('bank');
    setIsEditingUpi(false);
  } 

  const onClickEditUpi = () => {
    setIsEditingUpi(true);
  }

  const onClickVerifyUPI = () => {
    // console.log(upi)
    // if(!isValid_UPI_ID(upi)){
    //   console.log('not verifying')
    // }

  }

  const onClickEditBank = () => {
    let bankAccountForm = {
      inputValues: {
        accountNumber: bankDetails.accountNumber,
        cAccountNumber: bankDetails.accountNumber,
        ifscNumber:  bankDetails.ifscCode,
        bankName:  bankDetails.bankName
      },
      inputValidities: {
        accountNumber: '',
        cAccountNumber: '',
        ifscNumber: '',
        bankName: '',
      },
    }
    navigation.navigate('CashierBankAccount', {bankAccountForm})
  }

  const onClickAddBank = () => {
    navigation.navigate('CashierBankAccount')
  }

  const renderUPISuggestions = ({item, index}) => {
    return (
      <CustomTouchableOpacity onPress={()=>{setUpi(item)}} style={upi===item?styles.UPISuggestionSelectedView:styles.UPISuggestionView}>
        <CustomText style= {{color:upi===item? colors.palette.black212: colors.palette.grey646, fontSize: 14, fontWeight: '400'}}>{item}</CustomText>
      </CustomTouchableOpacity>
    )
  }

  const EditUpi = () => {
    return (
      <View style={{marginTop: 16}}>
        <CustomText style={{color: colors.palette.black212, fontSize: 14, fontWeight: '500'}}>Verify UPI ID</CustomText>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 8}}>
          <CustomTextInput 
          placeholder={'Enter UPI ID'}
          style={{flex: 1, height: 40, paddingLeft: 20, backgroundColor: colors.palette.white,borderRadius: 8, borderWidth: 1, borderColor: 'rgba(0, 0, 0, 0.20)'}}
          value={upi}
          onChangeText={setUpi}
          />
          <CustomTouchableOpacity onPress={onClickVerifyUPI} style={styles.VerifyButtonContainer}>
            <CustomText style={{fontSize: 14, fontWeight: '600', color: colors.palette.white}}>VERIFY</CustomText>
            {/* <ActivityIndicator size={'small'} color={colors.palette.white} /> */}
          </CustomTouchableOpacity>
        </View>

        <View>
          <FlatList 
          data={upiList}
          renderItem={renderUPISuggestions}
          horizontal={true}
          contentContainerStyle={{marginTop: 8}}
          showsHorizontalScrollIndicator={false}
          />
        </View>

        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 8}}>
          <CheckBox size={16} containerStyle={{marginLeft: 0, padding: 0, paddingRight: 0, marginRight: 5}} checked={isUPIDefault} onPress={()=>{setIsUPIDefault(!isUPIDefault)}
          } />
          <CustomText style={{color: colors.palette.grey909, fontSize: 12, fontWeight: '400'}}>Save this as default withdrawal account</CustomText>
        </View>
      </View>
    )
  }

  const RenderUpiCard = () => {
    const isUpiSelected = selectedMethod === 'upi';
    return (
      <CustomTouchableOpacity activeOpacity={1} onPress = {onSelectUPI} style = {[styles.UpiContainer, {opacity: false? 0.4: 1}]}>
        <View style={styles.UpiMainRow}>
          <View style = {styles.UpiTextIconRow}>
            {isUpiSelected ? <Icon name={'radio-checked'} style={styles.CheckedIcon} />
            : <Icon name={'radio-unchecked'} style={styles.UncheckedIcon} />}
            <View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <CustomText style={styles.UpiText}>{'UPI'}{"  "}</CustomText>
                {!bankDetails.upi && <NewTagIcon />}
              </View>
              {bankDetails.upi && <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <CustomText style={{color: colors.palette.black212, fontWeight: '500', fontSize: 14, marginRight: 4}}>{bankDetails.upi}</CustomText>
                <VerifiedIcon />
              </View>}
              {!bankDetails.upi && !isEditingUpi && <CustomText style={{color: colors.palette.green22, fontWeight: '500', fontSize: 14}}>Verified withdrawals up to ₹1lac</CustomText>}
            </View>
          </View>
          {isUpiSelected && bankDetails.upi && !isEditingUpi && <CustomTouchableOpacity onPress={onClickEditUpi} style = {{flexDirection: 'row'}}>
            <CustomText style={{color: colors.palette.blueF7, fontSize: 14, fontWeight: '400', marginRight: 4}}>Edit</CustomText>
            <EditIcon />
          </CustomTouchableOpacity>}
        </View>

        {isUpiSelected && isEditingUpi && EditUpi()}
      </CustomTouchableOpacity>
    )
  }

  const RenderBankCard = () => {
    const isBankSelected = selectedMethod === 'bank'
    return (
      <>
        <CustomTouchableOpacity onPress={onSelectBank} style = {styles.BankContainer}>
          <View style={styles.FlexDirectionRow}>
            {isBankSelected ? <Icon name={'radio-checked'} style={styles.CheckedIcon} />
            : <Icon name={'radio-unchecked'} style={styles.UncheckedIcon} />}
            <View style={styles.BankDetailsContainer}>
              {bankDetails.accountNumber ? <>
                <CustomText style={styles.TitleText}>{bankDetails.bankName}</CustomText>
                <CustomText style={styles.SubtitleText}>{secureMobileNo(bankDetails.accountNumber)}</CustomText>
              </>
              : <>
                <CustomTouchableOpacity onPress={onClickAddBank}>
                  <CustomText style={styles.AddBankAccount}>{'+Add Bank Account'}</CustomText>
                </CustomTouchableOpacity>
                <CustomText style={styles.AddBankNote}>{'Currently there are no valid banks added to your account'}</CustomText>
              </>}
            </View>
          </View>
          {isBankSelected && <CustomTouchableOpacity onPress={onClickEditBank} style = {styles.FlexDirectionRow}>
            <CustomText style={styles.EditButton}>Edit</CustomText>
            <EditIcon />
          </CustomTouchableOpacity>}
        </CustomTouchableOpacity>
        {bankDetails.bankUpdateComment && <View style={styles.BankErrorContainer}>
          <ErrorIcon />
          <CustomText style={styles.BankErrorText}>
            {bankDetails.bankUpdateComment}
            {/* {'Bank details are not matching the PAN Card details, Our teams will manually reach out to you shortly'} */}
          </CustomText>
        </View>}
      </>
    )
  }

  return (
    <SwipeModal
      tag={'CashierWithdrawFundsBreakupModal'}
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      showHeader={false}
      animationOffset={-350}
      isVisible={isVisible}
      onModalShow={showModal}
      containerStyle={styles.ModalContainer}
      enableSwipe={true}
    >
      <View style={styles.WithdrawTitleContainer}>
        <View style={styles.DraggerContainer}>
          <CustomTouchableOpacity onPress={closeModal} style={styles.DraggerIcon}>
            <DraggerIcon />
          </CustomTouchableOpacity>
        </View>
        {false ? 
        <WithdrawOtpModal
          enabled={enabled}
          phoneNo={phoneNo}
          email={email}
          onOTPSubmit={onOTPSubmit}
          onResend={onResend}
          onClose={onClose}
          isIncorrectOtp={isIncorrectOtp}
        /> 
        :
        <CustomScrollView style={styles.ScrollViewContainer}>
          <View style={styles.HeaderContainer}>
            <View style={styles.HeaderIconContainer}>
              {isInstantWithdraw ? <InstantWithdrawIcon width={16} height={26} />
              : <ClockIcon width={28} height={28} />}
            </View>
            <View style = {styles.WithdrawalAmountContainer}>
              <CustomText style={styles.WithdrawAmount}>
                {'\u20B9'}{addCommasToNumber(withdrawalAmount)}/-
              </CustomText>
              <CustomText style={styles.WithdrawSubText}>{isInstantWithdraw? 'Processed within 4 hours': 'Processed by tomorrow'}</CustomText>
            </View>
          </View>
          <View style={styles.SeparatorView} />
          <View style={styles.WithdrawalAmountContainer}>
            <CustomText style={styles.SelectAccountText}>{'Select your account'}</CustomText>
            <View style={styles.UpiBankContainer}>
              {RenderUpiCard()}
              <View style={styles.BankUpiSeparator} />
              {RenderBankCard()}
            </View>
          </View>
          <View style = {styles.WithdrawalBreakupContainer}>
            <View style={styles.WithdrawalBreakupHeader}>
              <CustomText style={styles.WithdrawTitle}>{'Withdrawal Breakup'}</CustomText>
              <CustomTouchableOpacity onPress={toggleWithdrawBreakupDetails}>
                <Icon name='more-arrow' style={{fontSize: 22, transform: [{rotate: isExpandedWithdrawBreakupDetails? '-90deg': '90deg'}], marginRight: 10 }} />
              </CustomTouchableOpacity>
            </View>
            <Collapsible collapsed={!isExpandedWithdrawBreakupDetails}>
              <View style={styles.WithdrawBreakupDetailsContainer}>
                {data.map(({ info, value, note, description }, index) => (
                  <Fragment key={`info-${index}`}>
                    <View style={styles.BreakupRowContainer}>
                      {!!info && <CustomText style={styles.BreakupTitle}>{info}</CustomText>}
                      {!!value && (<CustomText style={styles.BreakupTitle}>
                        {info === 'Net Withdrawn Amount' ? <CustomText style = {styles.NetWithdrawnAmount}>
                          {value ? '\u20B9' : ''}{value}{value ? '/-' : ''}
                        </CustomText>
                        : `${value ? '\u20B9' : ''}${value}${value ? '/-' : ''}`}
                        </CustomText>)}
                    </View>
                    {description ? <CustomText style={styles.BreakupDescription}>{description}</CustomText> : null}
                    {note ? <CustomText style={styles.BreakupNote}>{note}</CustomText> : null}
                    {index !== data.length-1 && <View style={styles.SeparatorView3} />}
                  </Fragment>
                ))}
              </View>
            </Collapsible>
          </View>
        </CustomScrollView>
        }
        {!false && <View style = {styles.Footer}>
          <View style={styles.NetAmountContainer}>
            <CustomText style={styles.NetPayAmount}>Net Amount</CustomText>
            <CustomText style={styles.NetPayAmountValue}>{'\u20B9'}{netPayAmount || 0}/-</CustomText>
          </View>
          <CustomTouchableOpacity onPress={onConfirm} style={styles.ButtonContainer}>
            <CustomText style={styles.ButtonText}>{'SEND OTP'}</CustomText>
          </CustomTouchableOpacity>
        </View>}
      </View>
    </SwipeModal>
  )
})
