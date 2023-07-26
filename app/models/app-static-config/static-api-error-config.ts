export const apiErrorConfig = {
  '0': { 'fallbackMessage': 'Network Error. Please try again' },
  '50': { 'fallbackMessage': 'There seems to be a technical glitch. Please try again after sometime or contact support' },
  '100': { 'fallbackMessage': 'Two factor authentication required' },
  '101': {
    'fallbackMessage': 'Verification failed! The OTP entered is either incorrect or expired. Please try again',
  },
  '102': {
    'fallbackMessage': 'There was an error in sending OTP. Please try again or contact support',
    'userNotFound': 'User not found',
  },
  '103': {
    'fallbackMessage': 'Your session has expired. Please login again',
    'autoLoginFailed': 'Auto login failed. Please try to login manually'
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
  '422028': {
    'fallbackMessage': 'Please ensure that the amount entered is 25 or above',
    'enterAmount': 'Please ensure that the amount entered is 25 or above',
    'amountShouldContainOnlyNumbers': 'Please ensure that the amount entered is 25 or above',
    'minimumDepositAmountAllowedIs': 'Please ensure that the amount entered is 25 or above',
    'amountIsLessThenMinimumRequired': 'Please ensure that the amount entered is 25 or above',
    'amountValidationError': 'Please ensure that the amount entered is 25 or above',
  },
  '422104': {
    'fallbackMessage': 'You are from a Banned state and cannot make any transactions on PokerBaazi',
    'stateName': 'You are from a Banned state and cannot make any transactions on PokerBaazi',
  },
  '422091': {
    'fallbackMessage': 'It\'s not you It\'s us! We are facing some issues in fullfilling your transaction. Please contact Support for further assisstance',
    'juspayCustomerIdAlreadyExistForCurrentUsersMobile': 'It\'s not you It\'s us! We are facing some issues in fullfilling your transaction. Please contact Support for further assisstance',
    'couldntInitiatePayment': 'It\'s not you It\'s us! We are facing some issues in fullfilling your transaction. Please contact Support for further assisstance',
  },
  '422059': {
    'fallbackMessage': 'It\'s not you It\'s us! We are facing some issues in fullfilling your transaction. Please contact Support for further assisstance',
    'transactionLimitValidationError': 'It\'s not you It\'s us! We are facing some issues in fullfilling your transaction. Please contact Support for further assisstance',
  },
  '422007': {
    'fallbackMessage': 'You have exceeded your Per Transaction limit. Head on to Responsible Gaming in Cashier to increase the same',
    'transactionLimitExceeded': 'You have exceeded your Per Transaction limit. Head on to Responsible Gaming in Cashier to increase the same'
  },
  "422008": {
    'fallbackMessage': 'You have exceeded your Daily deposit limit. Head on to Responsible Gaming in Cashier to increase the same',
    'dailyLimitExceeded': 'You have exceeded your Daily deposit limit. Head on to Responsible Gaming in Cashier to increase the same',
  },
  '422009': {
    'fallbackMessage': 'You have exceeded your Daily deposit count. Head on to Responsible Gaming in Cashier to increase the same',
    'dailyTransactionCountLimitExceeded': 'You have exceeded your Daily deposit count. Head on to Responsible Gaming in Cashier to increase the same'
  },
  '422010': {
    'fallbackMessage': 'You have exceeded your Weekly deposit limit. Head on to Responsible Gaming in Cashier to increase the same',
    'weeklyLimitExceeded': 'You have exceeded your Weekly deposit limit. Head on to Responsible Gaming in Cashier to increase the same',
  },
  '422011': {
    'fallbackMessage': 'You have exceeded your Weekly deposit count. Head on to Responsible Gaming in Cashier to increase the same',
    'weeklyTransactionCountLimitExceeded': 'You have exceeded your Weekly deposit count. Head on to Responsible Gaming in Cashier to increase the same',
  },
  '422012': {
    'fallbackMessage': 'You have exceeded your Monthly deposit limit. Head on to Responsible Gaming in Cashier to increase the same',
    'monthlyLimitExceeded': 'You have exceeded your Monthly deposit limit. Head on to Responsible Gaming in Cashier to increase the same'
  },
  '422013': {
    'fallbackMessage': 'You have exceeded your Monthly deposit count. Head on to Responsible Gaming in Cashier to increase the same',
    'monthlyTransactionCountLimitExceeded': 'You have exceeded your Monthly deposit count. Head on to Responsible Gaming in Cashier to increase the same',
  },
  '422029': {
    'fallbackMessage': 'Oops! The deposit code entered is invalid',
    'codeIsValidForASpecificPartnerOnly': 'Sorry! You cannot use this deposit code. Try with another one',
    'onlyAlphabetsNumbersUnderscoresAndHypenAllowedInPromoCod': 'Oops! The deposit code entered is invalid',
    'maximum30CharactersAllowedInPromoCode': 'Oops! The deposit code entered is invalid',
    'invalidCode': 'Oops! The deposit code entered is invalid',
    'amountValidationError': 'There should be a minimum deposit amount to use this deposit code',
    'codeIsValidForANewRegistrationsOnly': 'Looks like you entered a Sign Up code! Head on to \'Sign up code\' in Cashier to use this',
    'youAlreadyHaveATicketToTournamentNameInYourMyTicketSectionTryADifferentDepositCode': 'You already have ticket to the tournament(s) associated with this code',
    'codeAlreadyRedeemed': 'You have already used this deposit code. Please try with another one',
    'depositCodeValidationError': 'Oops! The deposit code entered is invalid',
    'depositCodeAlreadyUsedMaximumAllowedTimes': 'Oops! The deposit code entered has expired',
    'codeCanBeRedeemedOnlyOnFirstTransaction': 'This deposit code can only be used for your First Deposit. Kindly try with another one',
    'codeCanBeUsedFromRedeemVoucherScreen': 'Looks like you entered a Voucher! Head on to \'Redeem Voucher\' in Cashier to use this',
    'preKycDepositLimitExceededPleaseCompleteYourKycToMakeFurtherDeposits': 'Uh Oh! You cannot make any more deposits without completing your KYC',
    'codeExpired': 'Offer Code has been expired',
    'promoNotYetStarted': 'Offer Code not started yet',
  },
  '422099': {
    'fallbackMessage': 'Invalid card details',
  },
  '422036': {
    'fallbackMessage': 'The password you have entered is incorrect. Please try again',
  },
  '422037': {
    'fallbackMessage': 'The entered password has been used by you previously. Please create a new password',
  },
  '422039': {
    'fallbackMessage': 'You have not selected a payment method to fulfill your transactions. Please try again',
    'paymentMethodIsRequired': 'You have not selected a payment method to fulfill your transactions. Please try again',
    'invalidPaymentMethod': 'You have not selected a payment method to fulfill your transactions. Please try again',
  },
  '422040': {
    'fallbackMessage': 'We are unable to process your request. Please try again after sometime',
    'unableToDeletePaymentOption': 'We are unable to process your request. Please try again after sometime'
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
    'onlyAlphabetsNumbersAndSpacesAreAllowedInName': 'Please enter valid card holder\'s name to proceed',
  },
  '422038': {
    'fallbackMessage': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assisstance',
    'noEnabledPaymentMethodAvailable': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assisstance',
    'paymentGatewayCodeIsRequired': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assisstance',
    'invalidGateway': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assisstance',
    'onlyAlphabetsUnderscoreAndNumbersAreAllowedInPaymentGatewayCode': 'We are currently unable to process Deposits due to a technical error. Please contact Support for further assisstance',
  },
  '422111': {
    'fallbackMessage': 'Unauthorized! You cannot make deposits on PokerBaazi',
    'invalidRequestPlatform': 'Unauthorized! You cannot make deposits on PokerBaazi',
  },
  '422041': {
    'fallbackMessage': 'You have entered a wrong UPI ID. Please try again',
    'invalidVpa': 'You have entered a wrong UPI ID. Please try again',
    'enterVpa': 'You have entered a wrong UPI ID. Please try again',
  },
  '422062': {
    'fallbackMessage': 'Unable to save payment details',
  },
  '422044': {
    'fallbackMessage': 'Please enter a valid card expiry month to proceed',
    'expiryMonthIsRequired': 'Please enter a valid card expiry month to proceed',
    'invalidExpiryMonth': 'Please enter a valid card expiry month to proceed',
    'expiryYearIsRequired': 'Please enter a valid card expiry month to proceed',
    'expiryYearShouldBeOf4Digits': 'Please enter a valid card expiry month to proceed',
    'invalidExpiry': 'Please enter a valid card expiry month to proceed',
  },
  '422060': {
    'fallbackMessage': 'Oops! We made a mistake somewhere. Can you please try again?',
    'failedToCreateOrder': 'Oops! We made a mistake somewhere. Can you please try again?',
  },
  '422073': {
    'fallbackMessage': 'Your document will be verified manually within 1 working day'
  },
  '422074': {
    'fallbackMessage': 'Please add your First and Last name in your Profile to make deposits',
    'userHasnTUpdatedName': 'Please add your First and Last name in your Profile to make deposits',
  },
  '422076': {
    'fallbackMessage': 'oh-oh. Looks like your document belongs to a restricted state. Unfortunately, you won\'t be able to try again at this point',
  },
  '422077': {
    'fallbackMessage': 'Bank Account Number Validation',
  },
  '422078': {
    'fallbackMessage': 'Bank IFSC code Validation',
    'weDontAcceptPayTmBankDetails': 'We don\'t accept PayTM bank details. We request you to share any alternate bank details',
    'weDoNotAllowWithdrawalsToTheBankAccountYouMentioned': 'We do not allow withdrawals to the bank account you mentioned. Kindly try with another Bank'
  },
  '422070': {
    'fallbackMessage': 'oh-oh. Looks like your document belongs to a restricted state. Unfortunately, you won\'t be able to try again at this point',
    'documentNumberAlreadyExists': 'oh-oh. Looks like the uploaded document number already exist. Try again',
    'nameCheckedFailed': 'oh-oh. your name didn\'t match with our record, Try again or reach out to us at __SUPPORT_MAIL__',
    'userIsMinor': 'oh-oh. Looks like you are under age. Try again or reach out to us at __SUPPORT_MAIL__',
    'belongingToBannedState': 'oh-oh. Looks like your document belongs to a restricted state. Unfortunately, you won\'t be able to try again at this point',
  },
  '422079': {
    'fallbackMessage': 'oh-oh. You\'ve exceeded the maximum limit of attempts to verify bank details',
  },
  '422087': {
    'fallbackMessage': 'oh-oh. Looks like we are unable to find your domicile state',
  },
  '422100': {
    'fallbackMessage': 'Relax, You\'ve already completed your KYC',
  },
  '422101': {
    'fallbackMessage': 'oh-oh. Looks like we were unable to initiate your KYC request. Try again or reach out to us at __SUPPORT_MAIL__',
  },
  '422117': {
    'fallbackMessage': 'Relax, You\'ve already submitted your address proof for KYC approval',
  },
  '422118': {
    'fallbackMessage': 'Relax, You\'ve already submitted your PAN for KYC approval',
  },
  '422119': {
    'fallbackMessage': 'Account number already exists',
  },
  '422120': {
    'fallbackMessage': 'Your bank is already verified',
  },
  '422124': {
    'fallbackMessage': 'The entered OTP has expired. Please generate a new OTP and try again',
    'yourOtpHasBeenExpired': 'The entered OTP has expired. Please generate a new OTP and try again',
  },
  '422123': {
    'fallbackMessage': 'You have exceeded the OTP verification limit. Please try again in sometime',
    'maximumLimitOfVerificationIsExceeded': 'You have exceeded the OTP verification limit. Please try again in sometime',
  },
  '422057': {
    'fallbackMessage': 'Congratulations! Your transaction has been processed succesfully',
    'thereIsNotAPendingWithdrawTransactionWithThisReferenceNo': 'Congratulations! Your transaction has been processed succesfully',
  },
  '422058': {
    'fallbackMessage': 'We are facing troubles with your withdrawal request. Please contact playerrelations@pokerbaazi.com for further assisstance',
    'wrongBalanceTypeWithdrawInCommission': 'We are facing troubles with your withdrawal request. Please contact playerrelations@pokerbaazi.com for further assisstance',
  },
  '422075': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'frontFileDocsNotExistsOnBucket': 'Unable to upload doc. Please try again after some time',
    'backFileDocsNotExistsOnBucket': 'Unable to upload doc. Please try again after some time',
    'uploadedDocumentImageNotFound': 'Unable to upload doc. Please try again after some time',
    'yourAddressIsAlreadyVerified': 'Relax, You\'ve already submitted your address proof for KYC approval',
    'yourPanCardIsAlreadyVerified': 'Relax, You\'ve already submitted your PAN for KYC approval',
  },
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
  '422081': {
    'fallbackMessage': 'Maximum duration allowed is 3 months',
    'dateValidationError': 'The date range selected is invalid',
  },
  '422063': {
    'fallbackMessage': 'Date must be greater than today',
  },
  '422026': {
    'fallbackMessage': 'You are already at your maximum limit',
  },
  '422045': {
    'fallbackMessage': 'You have entered wrong NetBanking credentials to proceed further',
    'netBankingCodeIsRequired': 'You have entered wrong NetBanking credentials to proceed further',
    'invalidNetbankingCode': 'You have entered wrong NetBanking credentials to proceed further',
    'onlyAlphabetsAndNumbersAreAllowedInNetBankingCode': 'You have entered wrong NetBanking credentials to proceed further',
    'bankAccountDetailsNotFound': 'Please verify your Bank details to place a withdrawal',
  },
  '422053': {
    'fallbackMessage': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'userBalanceMismatch': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422055': {
    'fallbackMessage': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'amountTransferredFailedFromGateway': 'Due to a technical issue, we are unable to process your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422051': {
    'fallbackMessage': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after sometime',
    'errorWhilePerformingWithdrawTransaction': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after sometime',
  },
  '422181': {
    'fallbackMessage': 'You have exceeded your daily transaction limit. Contact playerrelations@pokerbaazi.com for further queries',
    'withdrawLimitExceeded': 'You have exceeded your daily transaction limit. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422054': {
    'fallbackMessage': 'Please choose if you want to save the used card or not in order to proceed further',
    'onlyBooleanIsAllowedInSavePaymentDetails': 'Please choose if you want to save the used card or not in order to proceed further',
  },
  '422096': {
    'fallbackMessage': 'Please enter a valid CVV in order to proceed further',
    'checkCvv': 'Please enter a valid CVV in order to proceed further',
  },
  '422046': {
    'fallbackMessage': 'Please enter a valid amount',
    'amountIsRequired': 'Please enter a valid amount',
    'amountShouldBeNumeric': 'Please enter a valid amount',
    'amountShouldBeGreaterThan100ForWaithdraw': 'Please enter a valid amount',
    'amountShouldBeGreaterThan1ForTransfer': 'Please enter a valid amount',
    'amountShouldBeLessThan9999999': 'Please enter a valid amount',
    'theAmountMayNotBeGreaterThan999999': 'The amount may not be greater than 999999',
  },
  '422050': {
    'fallbackMessage': 'Looks like you have insufficient withdrawable balance in your wallet',
    'insufficiantBalance': 'Looks like you have insufficient withdrawable balance in your wallet',
  },
  '422047': {
    'fallbackMessage': 'Please complete your KYC verification before going forward with your withdrawal request',
    'kycNotCompleted': 'Please complete your KYC verification before going forward with your withdrawal request',
  },
  '422048': {
    'fallbackMessage': 'Due to a technical issue, we are unable to place your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'typeIsRequired': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'typeShouldBeString': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'invalidType': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'paymentGatewayNotFound': 'Due to a technical issue, we are unable to place your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
    'invalidTypeChosen': 'Due to a technical issue, we are unable to place your withdrawal request. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422049': {
    'fallbackMessage': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'txnIdIsRequired': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
    'txnShouldBeString': 'Due to a technical issue, your withdrawal request cannot be placed right now. Please try again after 1 hour',
  },
  '422052': {
    'fallbackMessage': 'A minimum one time deposit of INR 25 needs to be made before a withdrawal request can be placed',
    'youHaveNotDoneAnyDepositTransactionYet': 'A minimum one time deposit of INR 25 needs to be made before a withdrawal request can be placed',
    'oneTimeDepositIsRequired': 'A minimum one time deposit of INR 25 needs to be made before a withdrawal request can be placed',
  },
  '422006': {
    'fallbackMessage': 'You have entered an incorrect OTP. Please try again',
    'otpIsRequired': 'You have entered an incorrect OTP. Please try again',
    'otpShouldBeNumeric': 'You have entered an incorrect OTP. Please try again',
    'otpShouldBeEqualTo6Digits': 'You have entered an incorrect OTP. Please try again',
    'otpIsInvalid': 'You have entered an incorrect OTP. Please try again',
    'youHaveEnteredWrongOtpForEmail': 'You have entered wrong otp',
    'thisOTPHasBeenExpired': 'You have entered an incorrect or expired OTP. Press \'Resend OTP \' and try again',
    'maximumLimitOfVerificationIsExceeded': 'Maximum limit of verification is exceeded',
    'otpValidationError': 'Otp Validation Error',
  },
  '422068': {
    'fallbackMessage': 'Unable to verify your document. Please try again',
    'partialMatchFoundWaitForOurResponse': 'Partial match found. Wait for our response',
  },
  '422069': {
    'fallbackMessage': 'Oh-oh. Please select valid document type',
  },
  '422071': {
    'fallbackMessage': 'Oh-oh. Please select valid document type',
  },
  '422072': {
    'fallbackMessage': 'Unable to upload front image of document. Please try again',
  },
  '422122': {
    'fallbackMessage': 'Unable to upload back image of document. Please try again',
  },
  '422121': {
    'fallbackMessage': 'Invalid bank name!',
  },
  '422025': {
    'fallbackMessage': 'Either you are in cooldown period or Your request is already pending',
  },
  '422084': {
    'fallbackMessage': 'Your name is already verified',
  },
  '422021': {
    'fallbackMessage': 'Provided values is greater or equal than current values',
  },
  '422135': {
    'fallbackMessage': 'Oh-oh! Insufficient Diamond Balance',
  },
  '422136': {
    'fallbackMessage': 'Powerups exhausted for current week',
  },
  '422131': {
    'fallbackMessage': 'Haven\'t received an OTP yet? Please click on resend OTP and try again',
  },
  '422133': {
    'fallbackMessage': 'Nothing to Update',
  },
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
  '422202': {
    'fallbackMessage': 'User request is already in pending',
  },
  '422206': {
    'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 206',
  },
  '422208': {
    "fallbackMessage": 'Oops! Looks like your mission has expired. Eligible winnings have been credited automatically'
  },
  '422209': {
    'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 209',
  },
  '422210': {
    "fallbackMessage": 'Something went wrong'
  },
  '422212': {
    'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 212',
  },
  '422213': {
    'fallbackMessage': 'Uh Oh! We are facing some issues in loading your missions. Error Code: 213',
  },
  '422214': {
    "fallbackMessage": 'You are short of coins to claim this target'
  },
  '422215': {
    'fallbackMessage': 'Uh Oh! We are facing some issues in crediting your ticket. Error Code: 215',
  },
  '422216': {
    'fallbackMessage': 'Prize claim request is not valid. Please contact player relations for more details',
  },
  '422218': {
    "fallbackMessage": 'This milestone can only be claimed once'
  },
  '422301': {
    'fallbackMessage': 'Your document verification has failed',
  },
  '422302': {
    'fallbackMessage': 'The Government servers are still unresponsive. We will retry this document from our end'
  },
  '422303': {
    'fallbackMessage': 'Your PAN verification has failed',
  },
  '422304': {
    'fallbackMessage': 'Age is below limit',
  },
  '422305': {
    'fallbackMessage': 'Oops! Did you upload a wrong Image? because the image does not match with the Document No. entered',
  },
  '422307': {
    'fallbackMessage': 'The Document you are trying to use already exists in our system. Please chat with us for more details',
  },
  '422308': {
    'fallbackMessage': 'Approved Voter Already exists',
  },
  '422309': {
    'fallbackMessage': 'Oops! Did you upload a wrong Image? because the image does not match with the PAN No. entered',
  },
  '422310': {
    'fallbackMessage': 'The PAN you are trying to use already exists in our system. Please chat with us for more details',
  },
  '422311': {
    'fallbackMessage': 'Uh Oh! We only allow users above 18 years on our platform. Looks like you are below 18 years of age',
  },
  '422312': {
    'fallbackMessage': 'You have entered a different person\'s document, Kindly ensure all KYC Documents belong to the same person'
  },
  '422313': {
    'fallbackMessage': 'Your Bank account will be verified manually within 1 working day',
  },
  '422314': {
    'fallbackMessage': 'You have entered a different person\'s bank details, Kindly ensure all details belong to the same person'
  },
  '422315': {
    'fallbackMessage': 'Uh Oh! Your Bank account details verification has failed'
  },
  '422317': {
    'fallbackMessage': 'The Aadhar you are trying to use already exists in our system. Please chat with us for more details'
  },
  '422318': {
    'fallbackMessage': 'Something went wrong. Please try again',
    'yourAddressIsAlreadyVerified': 'Your Address is already verified',
    'yourPanCardIsAlreadyVerified': 'Your Pan Card is already verified',
    'yourAadharIsAlreadyVerified': 'Your Aadhar is already verified'
  },
  '500000': {
    'fallbackMessage': 'There is an issue at our end, please try again in 5 minutes',
  },
  '500002': {
    'fallbackMessage': 'Something went wrong. Please try again',
  },
  '422180': {
    'fallbackMessage': 'Unable to verify document! Please check that the document ID entered matches with the uploaded document',
  },
  '422343': {
    'fallbackMessage': 'You have exceeded your instant withdrawal count. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422344': {
    'fallbackMessage': 'You have exceeded your normal withdrawal count. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422342': {
    'fallbackMessage': 'Ledger is not properly configured. Contact playerrelations@pokerbaazi.com for further queries',
  },
  '422341': {
    'fallbackMessage': 'Your Bank Details are incorrect. Please update your bank details.',
  },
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
  '422003': { 'fallbackMessage': 'You have entered an invalid username. Please enter your correct username' },
  '422004': { 'fallbackMessage': 'The password you have entered is incorrect. Please recheck your password and try again' },
  '422005': { 'fallbackMessage': 'Invalid signup bonus. Please try again' },
  // '422007': { 'fallbackMessage': 'The code is not valid for you' },
  '422017': { 'fallbackMessage': 'The auth type field is required' },
  '422128': { 'fallbackMessage': 'You are trying to login from a restricted region, Contact - playerrelations@pokerbaazi.com to understand this better' },
  '422129': { 'fallbackMessage': 'API_MESSAGE_OTP' },
  '422130': { 'fallbackMessage': 'We are facing an issue while logging you in via Truecaller. Please try to login using your phone number and OTP' },
  '422089': { 'fallbackMessage': 'Password is expired, Please change your password' },
  '422125': { 'fallbackMessage': 'Referral benefit can not be provided since referrer and referee are signing up from the same device' },
  '422126': { 'fallbackMessage': 'Referral benefit will be provided only to the 1st account created in a device' },
  '423001': { 'fallbackMessage': 'Account blocked' },
  '423002': { 'fallbackMessage': 'Your account is currently inactive. Please share your concern at playerrelations@pokerbaazi.com' },
  '450000': { 'fallbackMessage': 'IP Blocked' },
  '450001': { 'fallbackMessage': 'Ip blocked due to multiple attempt' },
  '450002': { 'fallbackMessage': 'Ip blocked permanently ' },
  '500001': { 'fallbackMessage': 'There is an issue at our end, please try again in 5 minutes' },
  '600001': { 'fallbackMessage': 'Mobile No already verified' },
  '422194': { 'fallbackMessage': 'Poker break limit exceeded.\tPoker break can be applied only once in a financial year\tTable Limit' },
  '45444': {
    'fallbackMessage': 'Unable to process your request. Please try again after some time',
    'errorValidatingTheTransactionKey': 'Error validating the transaction key',
    'transactionKeyExpired': 'TransactionKey expired',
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
    'getKycRemainingStepsFailed': 'Unable to fetch KYC status. Please try again or contact support',
    'getKycUrlFailed': 'Failed to initiate your KYC request. Please try again or contact support',
    'emailVerificationFailed': 'We could not verify your email address. Please try again or contact support',
    'updateProfileDetailsFailed': 'Unable to update details. Please try again or contact support',
    'updateAccountDetailsFailed': 'We could not update your details. Please try again or contact support',
    'updateDocDetailsFailed': 'Unable to update PAN details. Please try again or contact support',
    'updateKycDetailsFailed': 'Unable to process KYC. Please try again later',
    'userCoinEnquiryFailed': 'Unable to fetch details. Please try again later',
    'getInitiateKycFailed': 'Unable to initiate KYC. Please try again or contact support',
    'getBaaziRewardsFailed': 'Unable to fetch rewards. Please try again or contact support',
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
    'getPokerBreakDataFailed': '',
    'selfExclusionFailed': 'Self exclusion failed',
    "pokerBreakLimitExceeded": "Poker break limit exceeded. Poker break can be applied only once in a financial year.",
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
    'getMyRewardsStoreCategoriesFailed': 'Fail to fetch store category',
    'postRewardClaimDetailsFailed': 'Fail to claim reward. Please try again',
    'getMyRewardStatusBenefitDataFailed': 'Fail to fetch status and benefits data',
    'getMyRewardsHistoryCategoriesFailed': 'Unable to fetch details. Please try again or contact support',
    'getMyRewardExclusiveBenefitsFailed': 'Fail to fetch exclusive benefits',
    'postActivatePowerUpsFailed': 'Fail to activate powerups. Please try again',
    'getMyRewardsAddressFailed': 'Fail to fetch user address',
    'deleteMyRewardAddressFailed': 'Fail to delete address. Please try again',
    'putMyRewardAddressFailed': 'Fail to update address',
    'postMyRewardAddressFailed': 'Fail to Add address.Please try again',
    'getMyRewardsProductDetailsFailed': 'Fail to fetch product details. Please try again',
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
    'getMyRewardsStoreProductsFailed': 'Unable to fetch details. Please try again or contact support',
    'getMyRewardsHistoryTransactionsFailed': 'Unable to fetch details. Please try again or contact support',
    'getVideoRatingFailed': 'Unable to fetch details. Please try again or contact support',
    'postVideoRatingFailed': 'Failed to update ratings. Please try again',
    'getStatesListFailed': 'Failed to fetch details. Please try again',
    'deleteCardFailed': 'Failed to remove card. Please try again',
    'postUserLastSeenCoursesVideoBulkDataFailed': 'Unable to submit your responses. Please try again or contact support',
    'fetchLastSeenCoursesComponentFailed': 'Unable to fetch details. Please try again or contact support',
    'postUserSchoolBulkProgressFailed': 'Unable to submit your responses. Please try again or contact support',
    'updateExperiencedUserFailed': 'Unable to update user details. Please try again',
    'getAppAssetsConfigFailed': 'Unable to fetch app assets config',
  },
}
