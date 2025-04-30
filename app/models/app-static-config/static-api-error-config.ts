export const apiErrorConfig = {
  '0': { 'fallbackMessage': 'Network Error. Please try again' },
  '50': { 'fallbackMessage': 'There seems to be a technical glitch. Please try again after sometime or contact support' },
  '100': { 'fallbackMessage': 'Two factor authentication required' },
  '101': { 'fallbackMessage': 'Verification failed! The OTP entered is either incorrect or expired. Please try again' },
  '102': {
    'fallbackMessage': 'There was an error in sending OTP. Please try again or contact support',
    'userNotFound': 'User not found'
  },
  '103': {
    'fallbackMessage': 'Your session has expired. Please login again',
    'autoLoginFailed': 'Auto login failed. Please try to login manually'
  },
  '429': {
    'fallbackMessage': 'OTP limit reached. Please wait for 60 seconds and try again.',
    'tooManyRequestPleaseTryAfterSometime': 'OTP limit reached. Please wait for 60 seconds and try again. Current OTP remains valid for 5 minutes.'
  },
  '120': { 'fallbackMessage': 'No account found with the entered details. Please try again with the correct account details' },
  '121': { 'fallbackMessage': 'There seems to be multiple accounts with these details. Please contact support' },
  '122': { 'fallbackMessage': 'This phone number has already been registered. Please try again with a valid number' },
  '123': { 'fallbackMessage': 'USER_FLOW_VALIDATION_FAILED' },
  '124': { 'fallbackMessage': 'Verify your phone number by entering the verification code before going forward' },
  '125': { 'fallbackMessage': 'Please verify your email address. Your email, once verified, cannot be changed' },
  '130': { 'fallbackMessage': 'The entered mobile number is already in use. Either try with a new number or reach out to us at playerrelations@pokerbaazi.com' },
  '403': { 'fallbackMessage': 'Pokerbaazi app usage is restricted at your current location' },
  '500': { 'fallbackMessage': 'We are facing issues while connecting to our servers. Please try again' },
  '1000': { 'fallbackMessage': 'SDK_ERROR_CODE' },
  '1001': { 'fallbackMessage': 'SDK API VERSION NOT SUPPORTED' },
  '1002': { 'fallbackMessage': 'Expected user info from server' },
  '4050': { 'fallbackMessage': 'CONTEXTUAL_PARAM_VALIDATION_FAILED' },
  '401000': { 'fallbackMessage': 'Unauthorized to access' },
  '401001': { 'fallbackMessage': 'The password you have entered is incorrect. Please recheck your password and try again' },
  '401002': { 'fallbackMessage': 'Invalid Token' },
  '401003': { 'fallbackMessage': 'Token expired' },
  '401004': { 'fallbackMessage': 'Poker break' },
  '401005': { 'fallbackMessage': 'Token Not Provided' },
  '401007': { 'fallbackMessage': 'Login in somewhere else' },
  '401009': { 'fallbackMessage': 'Only 2 signups allowed in a device every 24 hours' },
  '422000': { 'fallbackMessage': 'Unprocessable Entity: Required Parameter(s) Missing' },
  '422001': { 'fallbackMessage': 'The entered number already exists. Please enter a valid number' },
  '422002': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'yourEmailIsNotVerified': 'Your Email is not verified. Please verify your email',
    'completeOtherKycStepsToVerifyBank': 'Oh-oh, You need to complete other KYC steps to verify bank',
    'documentNotSelectedPleaseSelectCorrectDocumentTypeAndTryAgain': 'Oh-oh, Please select a valid document type and try again',
    'invalidEmail': 'You have entered an invalid e-mail address. Please enter your correct e-mail',
    'emailIsRequired': 'Please verify your email before proceeding',
    'yourGivenEmailIsAlreadyExistsInOurRecord': 'This Email ID already exists',
    'yourGivenEmailIsInvalid': 'Your given email is not valid',
    'userNotExist': 'User Not Exists With Given Email Id'
  },
  '422003': { 'fallbackMessage': 'You have entered an invalid username. Please enter your correct username' },
  '422004': { 'fallbackMessage': 'The password you have entered is incorrect. Please recheck your password and try again' },
  '422005': { 'fallbackMessage': 'Invalid signup bonus. Please try again' },
  '422006': {
    'fallbackMessage': 'You have entered an incorrect OTP. Please try again',
    'otpIsRequired': 'You have entered an incorrect OTP. Please try again',
    'otpShouldBeNumeric': 'You have entered an incorrect OTP. Please try again',
    'otpShouldBeEqualTo6Digits': 'You have entered an incorrect OTP. Please try again',
    'otpIsInvalid': 'You have entered an incorrect OTP. Please try again',
    'youHaveEnteredWrongOtpForEmail': 'You have entered wrong otp',
    'thisOTPHasBeenExpired': 'You have entered an incorrect or expired OTP. Press \'Resend OTP \' and try again',
    'maximumLimitOfVerificationIsExceeded': 'Maximum limit of verification is exceeded',
    'otpValidationError': 'Otp Validation Error'
  },
  '422007': {
    'fallbackMessage': 'You have exhausted your per transaction limit. Go to Responsible Gaming in Wallet to increase your limit.',
    'transactionLimitExceeded': 'You have exhausted your per transaction limit. Go to Responsible Gaming in Wallet to increase your limit.'
  },
  '422008': {
    'fallbackMessage': 'You have exhausted your daily deposit limit. Go to Responsible Gaming in Wallet to increase your limit.',
    'dailyLimitExceeded': 'You have exhausted your daily deposit limit. Go to Responsible Gaming in Wallet to increase your limit.'
  },
  '422009': {
    'fallbackMessage': 'You have exhausted your daily deposit count.  Go to Responsible Gaming in Wallet to increase your limit.',
    'dailyTransactionCountLimitExceeded': 'You have exhausted your daily deposit count.  Go to Responsible Gaming in Wallet to increase your limit.'
  },
  '422010': {
    'fallbackMessage': 'You have exhausted your weekly deposit limit. Go to Responsible Gaming in Wallet to increase your limit.',
    'weeklyLimitExceeded': 'You have exhausted your weekly deposit limit. Go to Responsible Gaming in Wallet to increase your limit.'
  },
  '422011': {
    'fallbackMessage': 'You have exceeded your Weekly deposit count. Head on to Responsible Gaming in Cashier to increase the same',
    'weeklyTransactionCountLimitExceeded': 'You have exceeded your Weekly deposit count. Head on to Responsible Gaming in Cashier to increase the same'
  },
  '422012': {
    'fallbackMessage': 'You have exhausted your monthly deposit limit. Go to Responsible Gaming in Wallet to increase your limit.',
    'monthlyLimitExceeded': 'You have exhausted your monthly deposit limit. Go to Responsible Gaming in Wallet to increase your limit.'
  },
  '422013': {
    'fallbackMessage': 'You have exceeded your Monthly deposit count. Head on to Responsible Gaming in Cashier to increase the same',
    'monthlyTransactionCountLimitExceeded': 'You have exceeded your Monthly deposit count. Head on to Responsible Gaming in Cashier to increase the same'
  },
  '422017': { 'fallbackMessage': 'The auth type field is required' },
  '422021': { 'fallbackMessage': 'Provided values is greater or equal than current values' },
  '422025': { 'fallbackMessage': 'Either you are in cooldown period or Your request is already pending' },
  '422026': { 'fallbackMessage': 'You are already at your maximum limit' },
  '422028': {
    'fallbackMessage': 'Please ensure that the amount entered is ₹50 or above.',
    'enterAmount': 'Please ensure that the amount entered is ₹50 or above.',
    'amountShouldContainOnlyNumbers': 'Please ensure that the amount entered is ₹50 or above.',
    'minimumDepositAmountAllowedIs': 'Please ensure that the amount entered is ₹50 or above.',
    'amountIsLessThenMinimumRequired': 'Please ensure that the amount entered is ₹50 or above.',
    'amountValidationError': 'Please ensure that the amount entered is ₹50 or above.'
  },
  '422029': {
    'fallbackMessage': 'The deposit code entered is invalid.',
    'codeIsValidForASpecificPartnerOnly': 'Sorry! This deposit code is currently unavailable. Please try using a different code.',
    'onlyAlphabetsNumbersUnderscoresAndHypenAllowedInPromoCod': 'The deposit code entered is invalid.',
    'maximum30CharactersAllowedInPromoCode': 'The deposit code entered is invalid.',
    'invalidCode': 'The deposit code entered is invalid.',
    'amountValidationError': 'You must enter the minimum amount associated with this deposit code.',
    'codeIsValidForANewRegistrationsOnly': 'Sorry! This deposit code is invalid.',
    'youAlreadyHaveATicketToTournamentNameInYourMyTicketSectionTryADifferentDepositCode': 'You already have the ticket to the tournament(s) associated with this code.',
    'codeAlreadyRedeemed': 'This deposit code has already been redeemed. Please try using a different code.',
    'depositCodeValidationError': 'The deposit code entered is invalid.',
    'depositCodeAlreadyUsedMaximumAllowedTimes': 'This deposit code has expired. Please try using a different code.',
    'codeCanBeRedeemedOnlyOnFirstTransaction': 'This deposit code can only be used on your First Deposit. Please try using a different code.',
    'codeCanBeUsedFromRedeemVoucherScreen': 'Looks like you entered a Gift Card code! Go to \'Redeem Gift Card\' in Wallet to use this code.',
    'preKycDepositLimitExceededPleaseCompleteYourKycToMakeFurtherDeposits': 'Please complete your KYC to make a deposit.',
    'codeExpired': 'This deposit code has expired.',
    'promoNotYetStarted': 'This deposit code is currently inactive.'
  },
  '422036': { 'fallbackMessage': 'The password you have entered is incorrect. Please try again' },
  '422037': { 'fallbackMessage': 'The entered password has been used by you previously. Please create a new password' },
  '422038': {
    'fallbackMessage': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assistance',
    'noEnabledPaymentMethodAvailable': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assistance',
    'paymentGatewayCodeIsRequired': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assistance',
    'invalidGateway': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assistance',
    'onlyAlphabetsUnderscoreAndNumbersAreAllowedInPaymentGatewayCode': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assistance'
  },
  '422039': {
    'fallbackMessage': 'You have not selected a payment method to fulfill your transactions. Please try again',
    'paymentMethodIsRequired': 'You have not selected a payment method to fulfill your transactions. Please try again',
    'invalidPaymentMethod': 'You have not selected a payment method to fulfill your transactions. Please try again'
  },
  '422040': {
    'fallbackMessage': 'We are unable to process your request. Please try again after sometime',
    'unableToDeletePaymentOption': 'We are unable to process your request. Please try again after sometime'
  },
  '422041': {
    'fallbackMessage': 'You have entered a wrong UPI ID. Please try again',
    'invalidVpa': 'You have entered a wrong UPI ID. Please try again',
    'enterVpa': 'You have entered a wrong UPI ID. Please try again'
  },
  '422042': {
    'fallbackMessage': 'Please enter a valid card number to proceed',
    'enterCardNumber': 'Please enter a valid card number to proceed',
    'cardNumberCanBeBetween13To19DigitsOnly': 'Please enter a valid card number to proceed'
  },
  '422043': {
    'fallbackMessage': 'Please enter valid card holder\'s name to proceed',
    'maximum50CharactersAllowedInName': 'Please enter valid card holder\'s name to proceed',
    'enterName': 'Please enter valid card holder\'s name to proceed',
    'onlyAlphabetsNumbersAndSpacesAreAllowedInName': 'Please enter valid card holder\'s name to proceed'
  },
  '422044': {
    'fallbackMessage': 'Please enter a valid card expiry month to proceed',
    'expiryMonthIsRequired': 'Please enter a valid card expiry month to proceed',
    'invalidExpiryMonth': 'Please enter a valid card expiry month to proceed',
    'expiryYearIsRequired': 'Please enter a valid card expiry month to proceed',
    'expiryYearShouldBeOf4Digits': 'Please enter a valid card expiry month to proceed',
    'invalidExpiry': 'Please enter a valid card expiry month to proceed'
  },
  '422045': {
    'fallbackMessage': 'You have entered wrong NetBanking credentials to proceed further',
    'netBankingCodeIsRequired': 'You have entered wrong NetBanking credentials to proceed further',
    'invalidNetbankingCode': 'You have entered wrong NetBanking credentials to proceed further',
    'onlyAlphabetsAndNumbersAreAllowedInNetBankingCode': 'You have entered wrong NetBanking credentials to proceed further',
    'bankAccountDetailsNotFound': 'Please verify your Bank details to place a withdrawal',
    'updateAppToMakeDepositOnPokerbaazi': 'Please update the app to the latest version to make deposits on PokerBaazi'
  },
  '422046': {
    'fallbackMessage': 'Please enter a valid amount',
    'amountIsRequired': 'Please enter a valid amount',
    'amountShouldBeNumeric': 'Please enter a valid amount',
    'amountShouldBeGreaterThan100ForWaithdraw': 'Please enter a valid amount',
    'amountShouldBeGreaterThan1ForTransfer': 'Please enter a valid amount',
    'amountShouldBeLessThan9999999': 'Please enter a valid amount',
    'theAmountMayNotBeGreaterThan999999': 'The amount may not be greater than 999999'
  },
  '422047': {
    'fallbackMessage': 'Please complete your KYC verification before going forward with your withdrawal request',
    'kycNotCompleted': 'Please complete your KYC verification before going forward with your withdrawal request'
  },
  '422048': {
    'fallbackMessage': 'Due to a technical issue, we are unable to place your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'typeIsRequired': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'typeShouldBeString': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'invalidType': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'paymentGatewayNotFound': 'Due to a technical issue, we are unable to place your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'invalidTypeChosen': 'Due to a technical issue, we are unable to place your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries'
  },
  '422049': {
    'fallbackMessage': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'txnIdIsRequired': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'txnShouldBeString': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour'
  },
  '422050': {
    'fallbackMessage': 'Looks like you have insufficient withdrawable balance in your wallet',
    'insufficiantBalance': 'Looks like you have insufficient withdrawable balance in your wallet'
  },
  '422052': {
    'fallbackMessage': 'A minimum one time deposit of ₹50 needs to be made before a withdrawal request can be placed',
    'youHaveNotDoneAnyDepositTransactionYet': 'A minimum one time deposit of ₹50 needs to be made before a withdrawal request can be placed',
    'oneTimeDepositIsRequired': 'A minimum one time deposit of ₹50 needs to be made before a withdrawal request can be placed'
  },
  '422051': {
    'fallbackMessage': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after sometime',
    'errorWhilePerformingWithdrawTransaction': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after sometime'
  },
  '422053': {
    'fallbackMessage': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'userBalanceMismatch': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries'
  },
  '422054': {
    'fallbackMessage': 'Please choose if you want to save the used card or not in order to proceed further',
    'onlyBooleanIsAllowedInSavePaymentDetails': 'Please choose if you want to save the used card or not in order to proceed further'
  },
  '422055': {
    'fallbackMessage': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'amountTransferredFailedFromGateway': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries'
  },
  '422057': {
    'fallbackMessage': 'Congratulations! Your transaction has been processed successfully',
    'thereIsNotAPendingWithdrawTransactionWithThisReferenceNo': 'Congratulations! Your transaction has been processed successfully'
  },
  '422058': {
    'fallbackMessage': 'We are facing troubles with your withdrawal request. Please contact playerrelations@pokerbaazi.com for further assistance',
    'wrongBalanceTypeWithdrawInCommission': 'We are facing troubles with your withdrawal request. Please contact playerrelations@pokerbaazi.com for further assistance'
  },
  '422059': {
    'fallbackMessage': 'Sorry! Due to some technical issue we are unable to process your request. Please contact us at playerrelations@pokerbaazi.com.',
    'transactionLimitValidationError': 'Sorry! Due to some technical issue we are unable to process your request. Please contact us at playerrelations@pokerbaazi.com.'
  },
  '422060': {
    'fallbackMessage': 'Oops! We made a mistake somewhere. Can you please try again?',
    'failedToCreateOrder': 'Oops! We made a mistake somewhere. Can you please try again?'
  },
  '422062': { 'fallbackMessage': 'Unable to save payment details' },
  '422063': { 'fallbackMessage': 'Date must be greater than today' },
  '422068': {
    'fallbackMessage': 'Unable to verify your document. Please try again',
    'partialMatchFoundWaitForOurResponse': 'Partial match found. Wait for our response'
  },
  '422069': { 'fallbackMessage': 'Oh-oh. Please select valid document type' },
  '422070': {
    'fallbackMessage': 'oh-oh. Looks like your document belongs to a restricted state. Unfortunately, you won\'t be able to try again at this point',
    'documentNumberAlreadyExists': 'oh-oh. Looks like the uploaded document number already exist. Try again',
    'nameCheckedFailed': 'oh-oh. your name didn\'t match with our record, Try again or reach out to us at __SUPPORT_MAIL__',
    'userIsMinor': 'oh-oh. Looks like you are under age. Try again or reach out to us at __SUPPORT_MAIL__',
    'belongingToBannedState': 'oh-oh. Looks like your document belongs to a restricted state. Unfortunately, you won\'t be able to try again at this point'
  },
  '422071': {
    'fallbackMessage': 'Oh-oh. Please select valid document type',
    'updateAppToMakeWithdrawOnPokerbaazi': 'To make a withdrawal, please update your PokerBaazi app to the latest version.'
  },
  '422072': { 'fallbackMessage': 'Unable to upload front image of document. Please try again' },
  '422073': { 'fallbackMessage': 'Your document will be verified manually within 1 working day' },
  '422074': {
    'fallbackMessage': 'Please add your First and Last name in your Profile to make deposits',
    'userHasnTUpdatedName': 'Please add your First and Last name in your Profile to make deposits'
  },
  '422075': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'frontFileDocsNotExistsOnBucket': 'Unable to upload doc. Please try again after some time',
    'backFileDocsNotExistsOnBucket': 'Unable to upload doc. Please try again after some time',
    'uploadedDocumentImageNotFound': 'Unable to upload doc. Please try again after some time',
    'yourAddressIsAlreadyVerified': 'Relax, You\'ve already submitted your address proof for KYC approval',
    'yourPanCardIsAlreadyVerified': 'Relax, You\'ve already submitted your PAN for KYC approval'
  },
  '422076': { 'fallbackMessage': 'oh-oh. Looks like your document belongs to a restricted state. Unfortunately, you won\'t be able to try again at this point' },
  '422077': { 'fallbackMessage': 'Bank Account Number Validation' },
  '422078': {
    'fallbackMessage': 'Bank IFSC code Validation',
    'weDontAcceptPayTmBankDetails': 'We don\'t accept PayTM bank details. We request you to share any alternate bank details',
    'weDoNotAllowWithdrawalsToTheBankAccountYouMentioned': 'We do not allow withdrawals to the bank account you mentioned. Kindly try with another Bank'
  },
  '422079': { 'fallbackMessage': 'oh-oh. You\'ve exceeded the maximum limit of attempts to verify bank details' },
  '422081': {
    'fallbackMessage': 'Maximum duration allowed is 3 months',
    'dateValidationError': 'The date range selected is invalid'
  },
  '422084': { 'fallbackMessage': 'Your name is already verified' },
  '422087': { 'fallbackMessage': 'oh-oh. Looks like we are unable to find your domicile state' },
  '422089': { 'fallbackMessage': 'Password is expired, Please change your password' },
  '422091': {
    'fallbackMessage': 'Sorry! We are facing downtime with our payment partners. Please try again after some time.',
    'juspayCustomerIdAlreadyExistForCurrentUsersMobile': 'Sorry! We are facing downtime with our payment partners. Please try again after some time.',
    'couldntInitiatePayment': 'Sorry! We are facing downtime with our payment partners. Please try again after some time.'
  },
  '422096': {
    'fallbackMessage': 'Please enter a valid CVV in order to proceed further',
    'checkCvv': 'Please enter a valid CVV in order to proceed further'
  },
  '422099': { 'fallbackMessage': 'Invalid card details' },
  '422100': { 'fallbackMessage': 'Relax, You\'ve already completed your KYC' },
  '422101': { 'fallbackMessage': 'oh-oh. Looks like we were unable to initiate your KYC request. Try again or reach out to us at __SUPPORT_MAIL__' },
  '422104': {
    'fallbackMessage': 'Deposit/Withdraw on Pokerbaazi is restricted at your current location.',
    'stateName': 'Deposit/Withdraw on Pokerbaazi is restricted at your current location.'
  },
  '422111': {
    'fallbackMessage': 'Unauthorized! You cannot make deposits on PokerBaazi',
    'invalidRequestPlatform': 'Unauthorized! You cannot make deposits on PokerBaazi'
  },
  '422117': { 'fallbackMessage': 'Relax, You\'ve already submitted your address proof for KYC approval' },
  '422118': { 'fallbackMessage': 'Relax, You\'ve already submitted your PAN for KYC approval' },
  '422119': { 'fallbackMessage': 'Account number already exists' },
  '422120': { 'fallbackMessage': 'Your bank is already verified' },
  '422121': { 'fallbackMessage': 'Invalid bank name!' },
  '422122': { 'fallbackMessage': 'Unable to upload back image of document. Please try again' },
  '422123': {
    'fallbackMessage': 'You have exceeded the OTP verification limit. Please try again in sometime',
    'maximumLimitOfVerificationIsExceeded': 'You have exceeded the OTP verification limit. Please try again in sometime'
  },
  '422124': {
    'fallbackMessage': 'The entered OTP has expired. Please generate a new OTP and try again',
    'yourOtpHasBeenExpired': 'The entered OTP has expired. Please generate a new OTP and try again'
  },
  '422125': { 'fallbackMessage': 'Referral benefit can not be provided since referrer and referee are signing up from the same device' },
  '422126': { 'fallbackMessage': 'Referral benefit will be provided only to the 1st account created in a device' },
  '422127': {
    'fallbackMessage': 'Invalid Gift Card',
    'codeIsNotAGiftVoucher': 'Code is not a gift voucher',
    'giftVoucherAlreadyUsedMaximumAllowedTimes': 'Gift voucher already used maximum allowed times',
    'youAlreadyHaveTicketToTheTournamentSAssociatedWithThisVoucher': 'You already have ticket to the tournament(s) associated with this voucher',
    'giftVoucherAssociatedWithThisCampaignIsAlreadyRedeemed': 'Gift voucher associated with this campaign is already redeemed',
    'giftCardCanRedeemedByNewUsersOnly': 'Gift card can redeemed by new users only',
    'giftCardCanBeRedeemedAfterMakingMinimum1SuccessfulDeposit': 'Gift card can be redeemed after making minimum 1 successful deposit',
    'alreadyRedeemed': 'Gift voucher is already redeemed',
    'promoCampaignExpired': 'Campaign associated with this gift card is Expired',
    'loginUsingPhoneNumber': 'Please login using your registered phone number and OTP'
  },
  '422128': { 'fallbackMessage': 'You are trying to login from a restricted region, Contact - playerrelations@pokerbaazi.com to understand this better' },
  '422129': { 'fallbackMessage': 'API_MESSAGE_OTP' },
  '422130': { 'fallbackMessage': 'We are facing an issue while logging you in via Truecaller. Please try to login using your phone number and OTP' },
  '422131': { 'fallbackMessage': 'Haven\'t received an OTP yet? Please click on resend OTP and try again' },
  '422133': { 'fallbackMessage': 'Nothing to Update' },
  '422135': { 'fallbackMessage': 'Oh-oh! Insufficient Diamond Balance' },
  '422136': { 'fallbackMessage': 'Powerups exhausted for current week' },
  '422180': { 'fallbackMessage': 'Unable to verify document! Please check that the document ID entered matches with the uploaded document' },
  '422181': {
    'fallbackMessage': 'You have exceeded your daily transaction limit. Contact playerrelations@pokerbaazi.com for further queries',
    'withdrawLimitExceeded': 'You have exceeded your daily transaction limit. Contact playerrelations@pokerbaazi.com for further queries'
  },
  '422202': { 'fallbackMessage': 'User request is already in pending' },
  '422206': { 'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 206' },
  '422208': { 'fallbackMessage': 'Oops! Looks like your mission has expired. Eligible winnings have been credited automatically' },
  '422209': { 'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 209' },
  '422210': { 'fallbackMessage': 'Something went wrong' },
  '422212': { 'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 212' },
  '422213': { 'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 213' },
  '422214': { 'fallbackMessage': 'You are short of coins to claim this target' },
  '422215': { 'fallbackMessage': 'Uh Oh! We are facing some issues in crediting your ticket. Error Code: 215' },
  '422216': { 'fallbackMessage': 'Prize claim request is not valid. Please contact player relations for more details' },
  '422218': { 'fallbackMessage': 'This milestone can only be claimed once' },
  '422301': { 'fallbackMessage': 'Your document verification has failed' },
  '422302': { 'fallbackMessage': 'The Government servers are still unresponsive. We will retry this document from our end' },
  '422303': { 'fallbackMessage': 'Your PAN verification has failed' },
  '422304': { 'fallbackMessage': 'Age is below limit' },
  '422305': { 'fallbackMessage': 'Oops! Did you upload a wrong Image? because the image does not match with the Document No. entered' },
  '422307': { 'fallbackMessage': 'The Document you are trying to use already exists in our system. Please chat with us for more details' },
  '422308': { 'fallbackMessage': 'Approved Voter Already exists' },
  '422309': { 'fallbackMessage': 'Oops! Did you upload a wrong Image? because the image does not match with the PAN No. entered' },
  '422310': { 'fallbackMessage': 'The PAN you are trying to use already exists in our system. Please chat with us for more details' },
  '422311': { 'fallbackMessage': 'Uh Oh! We only allow users above 18 years on our platform. Looks like you are below 18 years of age' },
  '422312': { 'fallbackMessage': 'You have entered a different person\'s document, Kindly ensure all KYC Documents belong to the same person' },
  '422313': { 'fallbackMessage': 'Your Bank account will be verified manually within 1 working day' },
  '422314': { 'fallbackMessage': 'You have entered a different person\'s bank details, Kindly ensure all details belong to the same person' },
  '422315': { 'fallbackMessage': 'Uh Oh! Your Bank account details verification has failed' },
  '422317': { 'fallbackMessage': 'The Aadhar you are trying to use already exists in our system. Please chat with us for more details' },
  '422318': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'yourAddressIsAlreadyVerified': 'Your Address is already verified',
    'yourPanCardIsAlreadyVerified': 'Your Pan Card is already verified',
    'yourAadharIsAlreadyVerified': 'Your Aadhar is already verified'
  },
  '422341': { 'fallbackMessage': 'Your Bank Details are incorrect. Please update your bank details.' },
  '422342': { 'fallbackMessage': 'Ledger is not properly configured. Contact playerrelations@pokerbaazi.com for further queries' },
  '422343': { 'fallbackMessage': 'You have exceeded your instant withdrawal count. Contact playerrelations@pokerbaazi.com for further queries' },
  '422344': { 'fallbackMessage': 'You have exceeded your normal withdrawal count. Contact playerrelations@pokerbaazi.com for further queries' },
  '423001': { 'fallbackMessage': 'Account Deleted' },
  '423002': { 'fallbackMessage': 'Your account is currently inactive. Please share your concern at playerrelations@pokerbaazi.com' },
  '450000': { 'fallbackMessage': 'IP Blocked' },
  '450001': { 'fallbackMessage': 'Ip blocked due to multiple attempt' },
  '450002': { 'fallbackMessage': 'Ip blocked permanently ' },
  '422194': { 'fallbackMessage': 'Poker break limit exceeded.\tPoker break can be applied only once in a financial year\tTable Limit' },
  '45444': {
    'fallbackMessage': 'Unable to process your request. Please try again after some time',
    'errorValidatingTheTransactionKey': 'Error validating the transaction key',
    'transactionKeyExpired': 'TransactionKey expired'
  },
  '500000': { 'fallbackMessage': 'There is an issue at our end, please try again in 5 minutes' },
  '500001': { 'fallbackMessage': 'There is an issue at our end, please try again in 5 minutes' },
  '500002': { 'fallbackMessage': 'Something went wrong. Please try again' },
  '600001': { 'fallbackMessage': 'Mobile No already verified' },
  'PAUP422001': {
    'fallbackMessage': 'Please enter your email ID to proceed.'
  },
  'PAUP422002': {
    'fallbackMessage': 'Please enter a valid email ID.'
  },
  'PAUP422003': {
    'fallbackMessage': 'Please enter a valid email ID.'
  },
  'PAUP422004': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422005': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422006': {
    'fallbackMessage': 'Please enter the OTP sent on your device.'
  },
  'PAUP422007': {
    'fallbackMessage': 'Please enter the correct OTP sent on your device.'
  },
  'PAUP422008': {
    'fallbackMessage': 'Please enter the 6-digit OTP sent on your device.'
  },
  'PAUP422009': {
    'fallbackMessage': 'Please enter the 6-digit OTP sent on your device.'
  },
  'PAUP422010': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422011': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422012': {
    'fallbackMessage': 'This email ID is associated with an existing account. Please use a different email ID.'
  },
  'PAUP422013': {
    'fallbackMessage': 'This email ID has already been verified.'
  },
  'PAUP422014': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422015': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422016': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422017': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422018': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422019': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422020': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422021': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'GBFA422001': {
    'fallbackMessage': 'Session expired, please login again to continue playing.'
  },
  'GBFA422002': {
    'fallbackMessage': 'Session expired, please login again to continue playing.'
  },
  'GBFA422003': {
    'fallbackMessage': 'Session expired, please login again to continue playing.'
  },
  'GBFA422004': {
    'fallbackMessage': 'Session expired, please login again to continue playing.'
  },
  'PACO422118': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PACO422119': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PACO422120': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PACO422121': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PACO500102': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PAUP422022': {
    'fallbackMessage': 'There was an unexpected technical issue. Please contact us from your registered email ID at playerrelations@pokerbaazi.com.'
  },
  'PAUP422023': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422024': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422025': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422026': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422027': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422028': {
    'fallbackMessage': 'There was an unexpected technical issue. Please try again.'
  },
  'PAUP422029': {
    'fallbackMessage': 'There was an unexpected technical issue. Please contact us from your registered email ID at playerrelations@pokerbaazi.com.'
  },
  'PAUP422030': {
    'fallbackMessage': 'There was an unexpected technical issue. Please contact us from your registered email ID at playerrelations@pokerbaazi.com.'
  },
  'PACH422231': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422232': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422233': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422234': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422235': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422236': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422237': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422238': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422227': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422228': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422229': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422239': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422240': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422241': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACH422242': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACO422001': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PACO422101': {
    'fallbackMessage': 'Apologies, we\'ve faced an unexpected error. Please reach us at playerrelations@pokerbaazi.com'
  },
  'PAV04290001': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'maximum3TimesBugCanBeRaisedIn24Hours': 'Maximum 3 times Bug can be raised in 24 hours'
  },
  'PAV04220001': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'videoSizeExceededThan500MB': 'Video size exceeded than 500MB',
    'imageSizeExceededThan20MB': 'Image size exceeded than 20MB'
  },
  'PAV04220002': {
    'fallbackMessage': 'Something went wrong. Please try again'
  },
  'PAPR422042': {
    fallbackMessage: 'USER_NOT_AIC_MEMBER'
  },
  'PAPR422043': {
    fallbackMessage: 'POWER_UP_EXHAUSTED'
  },
  'PAPR422044': {
    fallbackMessage: 'POWER_UP_ALREADY_ACTIVE'
  },
  'PAPR422045': {
    fallbackMessage: 'TYPE_IS_REQUIRED'
  },
  'PAPR422046': {
    fallbackMessage: 'OFFSET_SHOULD_BE_NUMERIC'
  },
  'PAPR422047': {
    fallbackMessage: 'TYPE_IS_INVALID'
  },
  'PAPR422048': {
    fallbackMessage: 'OFFSET_SHOULD_BE_POSITIVE'
  },
  'PAPR422049': {
    fallbackMessage: 'ORDER_COLUMN_IS_INVALID'
  },
  'PAPR422050': {
    fallbackMessage: 'ORDER_TYPE_IS_INVALID'
  },
  'PAPR422051': {
    fallbackMessage: 'DATE_FIELD_IS_INVALID'
  },
  'PAPR422052': {
    fallbackMessage: 'FROM_DATE_SHOULD_BE_LESS_THAN_TO_DATE'
  },
  'PAPR422053': {
    fallbackMessage: 'LIMIT_SHOULD_BE_NUMERIC'
  },
  'PAPR422054': {
    fallbackMessage: 'LIMIT_SHOULD_BE_INTEGER'
  },
  'PAPR422055': {
    fallbackMessage: 'LIMIT_CANNOT_EXECEED_100'
  },
  'PAPR422056': {
    fallbackMessage: 'LIMIT_CANNOT_BE_LESS_THAN_1'
  },
  'PAPR422027': {
    fallbackMessage: 'INVALID_REQUEST'
  },
  'PAPR422028': {
    fallbackMessage: 'NO_ACTIVE_SUBSCRIPTION'
  },
  'PAPR422029': {
    fallbackMessage: 'ALREADY_INVITED_SOMEONE'
  },
  'PAPR422030': {
    fallbackMessage: 'ALREADY_PAST_SUBSCRIBER'
  },
  'PAPR422031': {
    fallbackMessage: 'REFREE_TO_SHOULD_BE_STRING'
  },
  'PAPR422032': {
    fallbackMessage: 'EITHER_REFEREE_ID_OR_CONTACT_NO_REQUIRED'
  },
  'PAPR422033': {
    fallbackMessage: 'INVALID_REFERED_USER'
  },
  'PAPR422034': {
    fallbackMessage: 'MULTIPLE_USERS_FOUND'
  },
  'PAPR422035': {
    fallbackMessage: 'PACKAGE_ID_REQUIRED'
  },
  'PAPR422036': {
    fallbackMessage: 'PACKAGE_ID_MUST_BE_NUMERIC'
  },
  'PAPR422037': {
    fallbackMessage: 'REFER_TO_REQUIRED'
  },
  'PAPR422038': {
    fallbackMessage: 'REFER_TO_MUST_BE_NUMERIC'
  },
  'PAPR422039': {
    fallbackMessage: 'ADMIN_ID_REQUIRED'
  },
  'PAPR422040': {
    fallbackMessage: 'ADMIN_ID_MUST_BE_NUMERIC'
  },
  'PAPR422041': {
    fallbackMessage: 'FIELD_SHOULD_BE_BOOLEAN'
  },
  'PAPR422057': {
    fallbackMessage: 'REFER_TO_MUST_NOT_BE_EMPTY'
  },

  'defaultErrorMessages': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'validateDepositAmountFailed': 'Unable to validate payment amount or deposit code',
    'depositCashFailed': 'Unable to add funds. Please try again or contact support',
    'getPaymentStoreDataFailed': 'Unable to fetch payment details. Please try again or contact support',
    'fetchPaymentStatusFailed': 'Unable to fetch payment status. Please try again or contact support',
    'getCashierBalancesFailed': 'Failed to fetch cashier balance. Please try again',
    'practiceChipsClaimFailed': 'Unable to claim your practice chips. Please try again',
    'getProfileDetailsFailed': 'Unable to fetch details. Please try again or contact support',
    'getKycUrlFailed': 'Failed to initiate your KYC request. Please try again or contact support',
    'emailVerificationFailed': 'We could not verify your email address. Please try again or contact support',
    'updateProfileDetailsFailed': 'Unable to update details. Please try again or contact support',
    'updateAccountDetailsFailed': 'We could not update your details. Please try again or contact support',
    'updateDocDetailsFailed': 'Unable to update PAN details. Please try again or contact support',
    'updateKycDetailsFailed': 'Unable to process KYC. Please try again later',
    'userCoinEnquiryFailed': 'Unable to fetch details. Please try again later',
    'getInitiateKycFailed': 'Unable to initiate KYC. Please try again or contact support',
    'getBalanceDetailFailed': 'Unable to fetch balance. Please try again or contact support',
    'getDashboardDataFailed': '',
    'getTableHistoryFailed': 'Unable to fetch your game sessions. Please try again or contact support',
    'getHandHistoryFailed': 'Unable to fetch hand history. Please try again or contact support',
    'getHandHistoryDetailFailed': 'Unable to fetch hand history details. Please try again or contact support',
    'getLockedAmountDetailsFailed': 'Unable to fetch locked amount balance. Please try again or contact support',
    'getWithDrawableBalanceFailed': 'Unable to fetch withdrawable  balance. Please try again or contact support',
    'getStatusBenefitsDataFailed': 'Unable to fetch details. Please try again or contact support',
    'activatePowerUpFailed': '',
    'getStoreDetailsFailed': 'Unable to fetch details. Please try again or contact support',
    'failedToUpdateDetails': 'Unable to update details. Please try again or contact support',
    'getPokerInsuranceFailed': 'Unable to poker insurance details. Please try again or contact support',
    'getPromoCodesFailed': 'Failed to refresh all offers',
    'checkDepositCodeFailed': 'Oops! The deposit code entered is invalid',
    'getPokerBreakDataFailed': '',
    'selfExclusionFailed': 'Self exclusion failed',
    'pokerBreakLimitExceeded': 'Poker break limit exceeded. Poker break can be applied only once in a financial year.',
    'getTableLimitDataFailed': 'Unable to fetch limits',
    'getDepositLimitDataFailed': '',
    'postDepositLimitDataFailed': 'We could not update your deposit limits. Please try again or contact support',
    'getStaticDataFailed': '',
    'getTicketOffersFailed': '',
    'getWalletTransactionFailed': 'Unable to fetch data. Please try again or contact support',
    'revertWalletTransactionFailed': 'There is no pending withdrawal with this reference no',
    'getLeaderboardFailed': 'Unable to fetch leaderboards',
    'getLeaderboardWinnings': 'Unable to fetch leaderboard winnings',
    'getReferralCodeFailed': 'Unable to fetch data',
    'getReferralTransactionFailed': 'Unable to fetch data',
    'getReferralListFailed': 'Unable to fetch data',
    'withdrawMoneyFailed': 'Your withdrawal request failed. Please try again or contact support',
    'postWithdrawAmountFailed': 'We could not fetch your balance. Please try again',
    'changePasswordStatusFailed': 'Unable to get your password status',
    'getOfcRewardCoinsGeneratedFailed': 'Unable to fetch details. Please try again or contact playerrelations@pokerbaazi.com',
    'getOfcRewardCashbackFailed': 'Unable to fetch details. Please try again or contact playerrelations@pokerbaazi.com',
    'getOfcRewardPromotionNudgesFailed': 'Unable to fetch details. Please try again or contact playerrelations@pokerbaazi.com',
    'userNotificationsFailed': 'There was an error in fetching notifications. Please try again or contact support',
    'userTicketFailed': 'Unable to fetch data. Please try again or contact support',
    'winnerListFailed': 'Unable to fetch data',
    'winnerDataFailed': '',
    'getMyCareerStatsFailed': 'Unable to fetch your career statistics',
    'getTwoStepStatusFailed': 'Unable to fetch details. Please try again or contact support',
    'updateTwoStepVerificationStatusFailed': 'We could not update your 2FA status. Please try again or contact support',
    'requestOtpFailed': 'There was an error in sending OTP. Please try again or contact support',
    'getDetailsFailed': 'Failed to fetch details. Please try again',
    'putResponsibleGamingDataFailed': 'We are unable to process your request at this time. Please try again later',
    'postRedeemGiftCardFailed': 'Unable to fetch gift card details. Please try again',
    'postActivatePowerUpsFailed': 'Fail to activate powerups. Please try again',
    'getUserProgressFailed': 'Failed to fetch old progress. Please try again later',
    'postUserDataFailed': 'Unable to submit your responses. Please try gain or contact support',
    'getPokerSchoolChapterFailed': 'Failed to fetch details. Please try again',
    'getPokerSchoolFreeQuizzesFailed': 'Failed to fetch details. Please try again',
    'getSchoolHomeScreenFailed': 'Failed to fetch details. Please try again',
    'getSchoolFeedDetailsFailed': 'Failed to fetch details. Please try again',
    'getSchoolEarnedBadgeFailed': 'Failed to fetch details. Please try again',
    'getPokerSchoolBadgeInfoFailed': 'Failed to fetch details. Please try again',
    'getPokerSchoolBadgeHeaderFailed': 'Failed to fetch details. Please try again',
    'getSchoolCoursesFailed': 'Failed to fetch details. Please try again',
    'getSchoolCourseDetailsFailed': 'Failed to fetch details. Please try again',
    'getSchoolFreeLessonsFailed': 'Failed to fetch details. Please try again',
    'getSchoolChapterDetailsFailed': 'Failed to fetch details. Please try again',
    'postUserSchoolProgressFailed': 'Unable to submit your responses. Please try again or contact support',
    'postUserSchoolVideoProgressFailed': 'Unable to submit your responses. Please try again or contact support',
    'postUserSchoolQuizProgressFailed': 'Unable to submit your responses. Please try again or contact support',
    'getVideoRatingFailed': 'Unable to fetch details. Please try again or contact support',
    'postVideoRatingFailed': 'Failed to update ratings. Please try again',
    'getStatesListFailed': 'Failed to fetch details. Please try again',
    'deleteCardFailed': 'Failed to remove card. Please try again',
    'postUserLastSeenCoursesVideoBulkDataFailed': 'Unable to submit your responses. Please try again or contact support',
    'fetchLastSeenCoursesComponentFailed': 'Unable to fetch details. Please try again or contact support',
    'postUserSchoolBulkProgressFailed': 'Unable to submit your responses. Please try again or contact support',
    'updateExperiencedUserFailed': 'Unable to update user details. Please try again',
    'getAppAssetsConfigFailed': 'Unable to fetch app assets config',
    'getPokerTvDataFailed': 'We\'re currently unable to fetch your details. Try again later.'
  }
}
