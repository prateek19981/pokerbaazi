import * as Types from './api-types'

import { ChangePasswordStatus } from '../api-invokes/change-password-status'
import { CreateUser } from '../api-invokes/create-user'
import { GetAllPromoCards } from '../api-invokes/get-all-promo-cards'
import { GetBaaziRewards } from '../api-invokes/get-baazi-rewards'
import { GetBalances } from '../api-invokes/get-balances'
import { GetCashierBalances } from '../api-invokes/get-cashier-balances'
import { GetDashboardData } from '../api-invokes/get-dashboard-data'
import { GetDepositLimitData } from '../api-invokes/get-deposit-limit-data'
import { GetGamingHistorySummary } from '../api-invokes/get-gaming-history-summary'
import { GetKycStatus } from '../api-invokes/get-kyc-status'
import { GetLockedAmount } from '../api-invokes/get-locked-amount'
import { GetMyRewards } from '../api-invokes/get-my-rewards'
import { GetPaymentGateway } from '../api-invokes/get-payment-gateway'
import { GetPokerBreakData } from '../api-invokes/get-poker-break-data'
import { GetPokerInsurance } from '../api-invokes/get-poker-insurance'
import { GetProfileDetails } from '../api-invokes/get-user-details'
import { GetPromoCards } from '../api-invokes/get-promo-cards'
import { GetStaticContent } from '../api-invokes/get-static-content'
import { GetTableLimitData } from '../api-invokes/get-table-limit-data'
import { GetTicketOffers } from '../api-invokes/get-ticket-offers'
import { GetTwoStepVerificationStatus } from '../api-invokes/get-two-step-verification-status'
import { GetUser } from '../api-invokes/get-user'
import { GetUserCredentials } from '../api-invokes/get-user-credentials'
import { GetWalletTransaction } from '../api-invokes/get-wallet-transaction'
import { GetLeaderboard } from '../api-invokes/get-leaderboard'
import { GetLeaderboardUsers } from '../api-invokes/get-leaderboard-users'
import { GetReferralCode } from '../api-invokes/get-referralcode'
import { GetReferralTransactions } from '../api-invokes/get-referraltransactions'
import { GetReferralList } from '../api-invokes/get-referrallist'
import { GetWithdrawableBalance } from '../api-invokes/get-withdrawable-balance'
import { PostWithdrawAmount } from '../api-invokes/post-withdraw-amount'
import { PutDepositLimitData } from '../api-invokes/put-deposit-limit-data'
import { PostDeclarationForm } from '../api-invokes/post-declaration-form'
import { PutResponsibleGamingData } from '../api-invokes/put-responsible-gaming-data'
import { SendOTP } from '../api-invokes/send-otp'
import { UpdateTwoStepVerificationStatus } from '../api-invokes/update-two-step-verification-status'
import { UserExists } from '../api-invokes/check-user-exists'
import { UserLogIn } from '../api-invokes/user-logIn'
import { UserRegister } from '../api-invokes/user-register'
import { VerifyOtp } from '../api-invokes/verify-otp'
import { WithdrawAmount } from '../api-invokes/withdraw-amount'
import { ValidateDepositAmount } from '../api-invokes/validate-deposit-amount'
import { PostPaymentDeposit } from '../api-invokes/post-payment-deposit'
import { RevertWalletTransaction } from '../api-invokes/revert-wallet-transaction'
import { PostProfileDetails } from '../api-invokes/post-profile-details'
import { GetUserNotifications } from '../api-invokes/get-user-notifications'
import { ClearUserNotifications } from '../api-invokes/clear-user-notifications'
import { GetUserNotificationsStatus } from '../api-invokes/get-user-notifications-status'
import { MarkUserNotificationsRead } from '../api-invokes/mark-user-notifications-read'
import { GetTableHistory } from '../api-invokes/get-table-history'
import { GetHandHistory } from '../api-invokes/get-hand-history'
import { GetTableHistoryDetail } from '../api-invokes/get-hand-history-detail'
import { PostAddCash } from '../api-invokes/post-add-cash'
import { PostClaimPracticeChips } from '../api-invokes/post-cliam-practice-chips'
import { GetPaymentStatus } from '../api-invokes/get-payment-status'
import { GetUserTickets } from '../api-invokes/get-user-tickets'
import { GetWinners } from '../api-invokes/get-winners'
import { GetWinnersData } from '../api-invokes/get-winners-data'
import { MyCareerStats } from '../api-invokes/get-my-career-stats'
import { GameLogin } from '../api-invokes/game-login'
import { GameLoginLocationCheck } from '../api-invokes/game-login-location-check'
import { GameLogout } from '../api-invokes/game-logout'
import { GetKycUrl } from '../api-invokes/get-kyc-url'
import { PostKycVerifyEmailOtp } from '../api-invokes/post-kyc-verfiy-email-otp'
import { PostAccountDetails } from '../api-invokes/post-account-details'
import { PostDocDetails } from '../api-invokes/post-doc-details'
import { PostUploadDetails } from '../api-invokes/post-upload-details'
import { PutUploadDocs } from '../api-invokes/put-upload-docs'
import { GetUserCoinEnquiry } from '../api-invokes/get-user-coin-enquiry'
import { GetAppBanner } from '../api-invokes/get-app-banner'
import { GetAppConfig } from '../api-invokes/get-app-config'
import { GetAppStaticConfig } from '../api-invokes/get-app-static-config'
import { GetAppSpecialSeries } from '../api-invokes/get-app-special-series'
import { GetAppMaintenanceStatus } from '../api-invokes/get-app-maintenance-status'
import { GetAppInfo } from '../api-invokes/get-app-info'
import { GetRemoteAssetsConfig } from '../api-invokes/get-remote-assets-config'
import { GetMyRewardsStoreCategories } from '../api-invokes/get-my-rewards-store-categories'
import { GetMyRewardsStoreProducts } from '../api-invokes/get-my-rewards-store-products'
import { GetMyRewardsHistoryCategories } from '../api-invokes/get-my-rewards-history-categories'
import { GetMyRewardsHistoryTransactions } from '../api-invokes/get-my-rewards-history-transactions'
import { PostRewardClaimDetails } from '../api-invokes/post-reward-claim-details'
import { GetTdsCertificate } from '../api-invokes/tds-certificate'
import { GetMyRewardStatusBenefitData } from '../api-invokes/get-my-reward-status-benifit-data'
import { GetMyRewardsStoreAddressModalStates } from '../api-invokes/get-my-rewards-store-address-modal-states'
import { GetMyRewardExclusiveProductsData } from '../api-invokes/get-my-reward-exclusive-products'
import { RedeemGiftCard } from '../api-invokes/redeem-gift-card'
import { GetMyRewardsAddressList } from '../api-invokes/get-my-rewards-address-list'
import { GetAmountSuggestions } from '../api-invokes/get-add-amount-suggestions'
import { PostMyRewardsAddressAdd } from '../api-invokes/post-my-rewards-address-add'
import { PostMyRewardsAddressDelete } from '../api-invokes/post-my-rewards-address-delete'
import { PostMyRewardsAddressUpdate } from '../api-invokes/post-my-rewards-address-update'
import { PostInitKyc } from '../api-invokes/post-kyc-init'
import { PostActivatePowerUps } from '../api-invokes/post-activate-powerups'
import { GetPendingBonus } from '../api-invokes/get-pending-bonus'
import { GetCashierData } from '../api-invokes/get-cashier-data'
import { GetPokerSchoolQuiz } from '../api-invokes/get-poker-school-quiz'
import { GetSchoolCoursesChaptersDetails } from '../api-invokes/get-school-courses-chapters-details'
import { GetPokerSchoolUserProgress } from '../api-invokes/get-poker-school-user-progress'
import { PostUserSchoolProgress } from '../api-invokes/post-user-school-progress'
import { GetSchoolHomeScreen } from '../api-invokes/get-school-home-screen'
import { GetSchoolCourses } from '../api-invokes/get-school-courses'
import { GetSchoolFreeLessons } from '../api-invokes/get-school-free-lesson'
import { GetSchoolChapterDetails } from '../api-invokes/get-school-chapter-details'
import { GetPokerSchoolFreeQuizzes } from '../api-invokes/get-poker-school-free-quiz'
import { GetSchoolFeeds } from '../api-invokes/get-school-feeds'
import { GetFantasyGameUrl } from '../api-invokes/get-fantasy-game-url'
import { GetPokerSchoolChapterQuiz } from '../api-invokes/get-poker-school-chapter-quiz'
import { PostUserSignInCreds } from '../api-invokes/post-user-signin-creds'
import { PostUserSendOTP } from '../api-invokes/post-user-send-otp'
import { PostLegacyUserActivateSendOtp } from '../api-invokes/post-legacy-user-activate-send-otp'
import { PutChangePassword } from '../api-invokes/put-change-password'
import { PostUpdatePassword } from '../api-invokes/post-update-password'
import { PutForgetPassword } from '../api-invokes/put-forget-password'
import { PostLegacyUserActivateInit } from '../api-invokes/post-legacy-user-activate-init'
import { PostLegacyUserActivateUpdate } from '../api-invokes/post-legacy-user-activate-update'
import { PostUserSignInOTP } from '../api-invokes/post-user-signin-otp'
import { GetPokerSchoolVideoRating } from '../api-invokes/get-poker-school-video-rating'
import { PostPokerSchoolVideoRating } from '../api-invokes/post-poker-school-video-rating'
import { PostUserSignupOTP } from '../api-invokes/post-user-signup-otp'
import { GetStatesList } from '../api-invokes/get-state-list'
import { DeleteCard } from '../api-invokes/delete-card'
import { GetFinishedLeaderboard } from '../api-invokes/get-finished-leaderboard'
import { GetLeaderboardForTable } from '../api-invokes/get-leaderboard-for-table'
import { PutUpdateFirebaseDeviceToken } from '../api-invokes/put-update-firebase-device-token'
import { GetSchoolCourseDetails } from '../api-invokes/get-school-course-details'
import { GetWithdrawLimits } from '../api-invokes/get-withdraw-limits'
import { GetSchoolLearningDetails } from '../api-invokes/get-school-learning-details'
import { PostPokerSchoolLastSeenCourseComponent } from '../api-invokes/post-poker-school-last-seen-course-component'
import { GetPokerSchoolLastSeenCourseComponent } from '../api-invokes/get-poker-school-last-seen-course-component'
import { GetUserLeaderboardEarningsDetails } from '../api-invokes/get-user-leaderboard-earnings-details'
import { GetLeaderboardWinningLedger } from '../api-invokes/get-leaderboard-winning-ledger'
import { GetFtdBonusLedger } from '../api-invokes/get-ftd-bonus-ledger'
import { GetFtdBonusOverview } from '../api-invokes/get-ftd-bonus-overview'
import { GetUserJoinedRooms } from '../api-invokes/get-user-joined-rooms'
import { GetSchoolBadgeHeader } from '../api-invokes/get-school-badge-header'
import { GetSchoolEarnedBadge } from '../api-invokes/get-school-earned-badge'
import { GetPokerSchoolBadgeInfo } from '../api-invokes/get-school-badge-info'
import { OfflineTournamentRegStatus } from '../api-invokes/get-offline-tournament-reg-status'
import { PostUserSigninTrueCaller } from '../api-invokes/post-user-signin-truecaller'
import { GetIsUsernameAvailable } from '../api-invokes/get-is-username-available'
import { PostSignupBonusCode } from '../api-invokes/post-signup-bonus-code'
import { GetAppRemotePokerSchoolConfig } from '../api-invokes/get-app-remote-poker-school-config'
import { GetActiveLeaderboards } from '../api-invokes/get-active-leaderboards'
import { GetLobbyList } from '../api-invokes/get-lobby-list'
import { GetTableList } from '../api-invokes/get-table-list'
import { GetCoinsEnquiryFiltersList } from '../api-invokes/get-coins-enquiry-filters-list'
import { GetRecentClaims } from '../api-invokes/get-recent-claims'
import { GetPersonalisedTargetTickets } from '../api-invokes/get-personalised-target-tickets'
import { PutTargetSeen } from '../api-invokes/put-target-seen'
import { GetUserTargetSummary } from '../api-invokes/get-user-target-summary'
import { GetTargetDetails } from '../api-invokes/get-target-details'
import { GetExpiredTargets } from '../api-invokes/get-expired-targets'
import { PostClaimTargetMilestone } from '../api-invokes/post-claim-target-milestone'
import { GetUserDisplaySegments } from '../api-invokes/get-user-display-segments'
import { GetTargetCoinsDetails } from '../api-invokes/get-target-coins-details'
import { GetPokerShuffleData } from '../api-invokes/get-poker-shuffle-data'
import { PostProfileUpdateExperiencedUser } from '../api-invokes/post-profile-update-experienced-user'
import { GetCashGames } from '../api-invokes/get-cash-games'

/**
 * Manages all requests to the API.
 */
export class Api {
  /**
   * Get the users' data
   */
  static async getUser(): Promise<Types.GetUserResult> {
    return new GetUser().invoke()
  }

  /**
   * Get the tds certificate
   */
  static async getTdsCertificate(payload: any): Promise<Types.APIResult> {
    return new GetTdsCertificate().invoke(payload)
  }

  /**
   * Get the users data
   */
  static async getPromoCards(payload: any): Promise<Types.DefaultResult> {
    return new GetPromoCards().invoke(payload)
  }

  /**
   * Create user
   * @param data
   */
  static async createUser(data: Types.User) {
    return new CreateUser().invoke(data)
  }

  /**
   * Get user balances
   * @param data
   */
  static async getBalances(): Promise<Types.DefaultResult> {
    return new GetBalances().invoke()
  }

  /**
   * Get user locked amount balances
   * @param data
   */
  static async getLockedAmount(payload): Promise<Types.DefaultResult> {
    return new GetLockedAmount().invoke(payload)
  }

  /**
   * Get user withdrawable amount balances
   * @param data
   */
  static async getWithDrawableBalance(): Promise<Types.DefaultResult> {
    return new GetWithdrawableBalance().invoke()
  }

  /**
   * Get poker break data
   */
  static async getPokerBreakData(): Promise<Types.APIResult> {
    return new GetPokerBreakData().invoke()
  }

  /**
   * Get payment gateway data
   */
  static async getPaymentGateway(): Promise<Types.APIResult> {
    return new GetPaymentGateway().invoke()
  }

  /**
   * Post payment deposit data.
   * @param payload contains payload for post call
   */
  static async postPaymentDeposit(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new PostPaymentDeposit().invoke(payload)
  }

  /**
   * Put responsible gaming data
   */
  static async putResponsibleGamingData(
    payload: Types.ObjectInterface,
  ): Promise<Types.APIResult> {
    return new PutResponsibleGamingData().invoke(payload)
  }

  /**
   * Put deposit limit data
   */
  static async putDepositLimitData(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new PutDepositLimitData().invoke(payload)
  }

  /**
   * Post declaration form image
   */
  static async postDeclarationForm(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new PostDeclarationForm().invoke(payload)
  }

  /**
   * Get Table limit data
   */
  static async getTableLimitData(): Promise<Types.APIResult> {
    return new GetTableLimitData().invoke()
  }

  /**
   * Get deposit limit data
   */
  static async getDepositLimitData() {
    return new GetDepositLimitData().invoke()
  }

  /**
   * Get Cashier balances
   * @param data
   */
  static async getCashierBalances(payload) {
    return new GetCashierBalances().invoke(payload)
  }

  /**
   * Get Ticket and offers
   * @param data
   */
  static async getTicketOffers(payload) {
    return new GetTicketOffers().invoke(payload)
  }

  /**
   * Revert wallet transaction
   * @param data
   */
  static async revertWalletTransaction(payload) {
    return new RevertWalletTransaction().invoke(payload)
  }

  /**
   * validate deposit amount
   */
  static async validateDepositAmount(payload) {
    return new ValidateDepositAmount().invoke(payload)
  }

  /**
   * Get baazi rewards
   */
  static async getBaaziRewards() {
    return new GetBaaziRewards().invoke()
  }

  /**
   * Get my rewards
   */
  static async getMyRewards() {
    return new GetMyRewards().invoke()
  }

  /**
   * Post rewards user claimed
   */
  static async postRewardClaimDetails(payload) {
    return new PostRewardClaimDetails().invoke(payload)
  }

  /**
   * Get my rewards
   */
  static async getMyRewardsStoreProducts(params) {
    return new GetMyRewardsStoreProducts().invoke(params)
  }

  /**
   * Get my rewards
   */
  static async getMyRewardsStoreCategories() {
    return new GetMyRewardsStoreCategories().invoke()
  }

  /**
   * Get my rewards
   */
  static async getMyRewardsAddressList() {
    return new GetMyRewardsAddressList().invoke()
  }

  /**
   * Get my rewards
   */
  static async getMyRewardsStoreAddressModalStates(params) {
    return new GetMyRewardsStoreAddressModalStates().invoke(params)
  }

  /**
   * Get my rewards
   */
  static async postMyRewardsAddressAdd(params) {
    return new PostMyRewardsAddressAdd().invoke(params)
  }

  /**
   * Get my rewards
   */
  static async postMyRewardsAddressUpdate(params) {
    return new PostMyRewardsAddressUpdate().invoke(params)
  }

  /**
   * Get my rewards
   */
  static async postMyRewardsAddressDelete(params) {
    return new PostMyRewardsAddressDelete().invoke(params)
  }

  /**
   * Get my rewards
   */
  static async getMyRewardStatusBenefitData() {
    return new GetMyRewardStatusBenefitData().invoke()
  }

  /**
   * Get my rewards
   */
  static async postActivatePowerUps() {
    return new PostActivatePowerUps().invoke()
  }

  /**
   * Get my rewards exclusive products
   */

  static async getMyRewardsExclusiveProducts() {
    return new GetMyRewardExclusiveProductsData().invoke()
  }

  /**
   * Get my rewards
   */
  static async getMyRewardsHistoryTransactions(params) {
    return new GetMyRewardsHistoryTransactions().invoke(params)
  }

  /**
   * Get my rewards
   */
  static async getMyRewardsHistoryCategories() {
    return new GetMyRewardsHistoryCategories().invoke()
  }

  /**
   * Get poker insurance data
   */
  static async getPokerInsurance() {
    return new GetPokerInsurance().invoke()
  }

  /**
   * Get user details
   */
  static async getProfileDetails(params) {
    return new GetProfileDetails().invoke(params)
  }

  /**
   * Get kyc url
   */
  static async getKycUrl() {
    return new GetKycUrl().invoke()
  }

  /**
   * Post user details
   */
  static async postProfileDetails(payload) {
    return new PostProfileDetails().invoke(payload)
  }

  /**
   * Post user update experienced user flag
   */
  static async postProfileUpdateExperiencedUser(payload) {
    return new PostProfileUpdateExperiencedUser().invoke(payload)
  }

  /**
   * Post user account details
   */
  static async postAccountDetails(payload) {
    return new PostAccountDetails().invoke(payload)
  }

  /**
   * Post user account details
   */
  static async postDocDetails(payload) {
    return new PostDocDetails().invoke(payload)
  }

  /**
   * Post user account details
   */
  static async postUploadDetails(payload) {
    return new PostUploadDetails().invoke(payload)
  }

  /**
   * Post user account details
   */
  static async putUploadDocs(payload) {
    return new PutUploadDocs().invoke(payload)
  }

  /**
   * Post user details
   */
  static async postKycVerifyEmailOtp(payload) {
    return new PostKycVerifyEmailOtp().invoke(payload)
  }

  /**
   * Get user details
   */
  static async getKycStatus() {
    return new GetKycStatus().invoke()
  }

  /* Get wallet transaction data
   */
  static async getWalletTransaction(params): Promise<Types.APIResult> {
    return new GetWalletTransaction().invoke(params)
  }

  /**
   * Get Leader board data
   */

  static async getLeaderboard(params): Promise<Types.APIResult> {
    return new GetLeaderboard().invoke(params)
  }

  /**
   * Get Leader board data
   */

  static async getLeaderboardUsers(params): Promise<Types.APIResult> {
    return new GetLeaderboardUsers().invoke(params)
  }

  /**
   * Get Referral code data
   */

  static async getReferralCode(): Promise<Types.APIResult> {
    return new GetReferralCode().invoke()
  }

  /**
   * Get Referral code data
   */

  static async getReferralTransactions(params): Promise<Types.APIResult> {
    return new GetReferralTransactions().invoke(params)
  }

  /**
   * Get Referral code data
   */

  static async getReferralList(params): Promise<Types.APIResult> {
    return new GetReferralList().invoke(params)
  }

  /**
   * Get the all promo code data
   */
  static async getAllPromoCards(): Promise<Types.DefaultResult> {
    return new GetAllPromoCards().invoke()
  }

  /**
   * Get dashboard data
   */
  static async getDashboardData() {
    return new GetDashboardData().invoke()
  }

  /**
   * Get gaming history summary data
   */
  static async getGamingHistorySummary(): Promise<Types.DefaultResult> {
    return new GetGamingHistorySummary().invoke()
  }

  /**
   * Check user exists
   */
  static async checkUserExists(queryString): Promise<Types.UserExistsResponse> {
    return new UserExists().invoke(queryString)
  }

  /**
   * Check user log in
   */
  static async userLoggedIn(payload: Types.UserLoginRequest): Promise<Types.UserLoginResponse> {
    return new UserLogIn().invoke(payload)
  }

  /**
   * Check user register in
   */
  static async userRegister(
    payload: Types.UserRegisterRequest,
  ): Promise<Types.UserRegisterResponse> {
    return new UserRegister().invoke(payload)
  }

  /**
   * Check verify otp in
   */
  static async verifyOtp(otp: string): Promise<Types.DefaultResult> {
    return new VerifyOtp().invoke(otp)
  }

  /**
   * Get user credentials to send otp when user forgets his password
   */
  static async getUserCredentials(username: string) {
    return new GetUserCredentials().invoke(username)
  }

  /**
   * Change Password Status of the user
   */
  static async getChangePasswordStatus() {
    return new ChangePasswordStatus().invoke()
  }

  /**
   * Get User Notifications
   */
  static async getUserNotifications(params) {
    return new GetUserNotifications().invoke(params)
  }

  /**
   * Clear User Notifications
   */
  static async clearUserNotifications() {
    return new ClearUserNotifications().invoke('')
  }

  /**
   * Mark User Notifications as read
   */
  static async markUserNotificationsRead(params) {
    return new MarkUserNotificationsRead().invoke(params)
  }

  /**
   * Get User Notifications Status
   */
  static async getUserNotificationsStatus() {
    return new GetUserNotificationsStatus().invoke()
  }

  /**
   * Get App Banner
   */
  static async getAppBanner(payload) {
    return new GetAppBanner().invoke(payload)
  }

  /**
   * Get User Tickets data
   */
  static async getUserTickets(params): Promise<Types.APIResult> {
    return new GetUserTickets().invoke(params)
  }

  /**
   * Get User Personalised Target Tickets data
   */
  static async getPersonalisedTargetTickets(params): Promise<Types.APIResult> {
    return new GetPersonalisedTargetTickets().invoke(params)
  }

  /**
   * Get status of Two-Step Verification Status of the user
   */
  static async getTwoStepVerificationStatus(): Promise<Types.TwoStepVerificationStatusResponse> {
    return new GetTwoStepVerificationStatus().invoke()
  }

  /**
   * Update Two-Step Verification Status of the user
   */
  static async updateTwoStepVerificationStatus(
    payload: Types.TwoStepVerificationStatusRequest,
  ): Promise<Types.TwoStepVerificationStatusResponse> {
    return new UpdateTwoStepVerificationStatus().invoke(payload)
  }

  /**
   * Put deposit limit data
   */
  static async postWithdrawAmount(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new PostWithdrawAmount().invoke(payload)
  }

  /**
   * get static content
   */
  static async getStaticContent() {
    return new GetStaticContent().invoke()
  }

  /**
   * to request OTP on mobile
   */
  static async sendOtp(payload): Promise<Types.APIResult> {
    return new SendOTP().invoke(payload)
  }

  /**
   * get game table history
   */
  static async getTableHistory(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new GetTableHistory().invoke(payload)
  }

  /**
   * get game hand history
   */
  static async getHandHistory(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new GetHandHistory().invoke(payload)
  }

  /**
   * get game hand history
   */
  static async getHandHistoryDetail(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new GetTableHistoryDetail().invoke(payload)
  }

  /**
   * to request money withdraw
   */
  static async withdrawAmount(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new WithdrawAmount().invoke(payload)
  }

  /**
   * to request withdraw limits
   */
  static async withdrawLimits(): Promise<Types.APIResult> {
    return new GetWithdrawLimits().invoke()
  }

  /**
   * to add money
   */
  static async postAddCash(payload: Types.ObjectInterface): Promise<Types.APIResult> {
    return new PostAddCash().invoke(payload)
  }

  /**
   * to claim practice chips
   */
  static async claimPracticeChips(): Promise<Types.APIResult> {
    return new PostClaimPracticeChips().invoke()
  }

  /**
   * to claim practice chips
   */
  static async getPendingBonus(payload): Promise<Types.APIResult> {
    return new GetPendingBonus().invoke(payload)
  }

  /**
   * Get payment status data
   */
  static async getPaymentStatus(payload) {
    return new GetPaymentStatus().invoke(payload)
  }

  /**
   * Get Tournament Top 5 Winners data
   */
  static async getWinners(params): Promise<Types.APIResult> {
    return new GetWinners().invoke(params)
  }

  /**
   * Get Winner User data
   */
  static async getWinnersData(params): Promise<Types.APIResult> {
    return new GetWinnersData().invoke(params)
  }

  /**
   * Get My Career stats
   */
  static async getMyCareerStats(payload) {
    return new MyCareerStats().invoke(payload)
  }

  /**
   * Game login
   */
  static async gameLogin() {
    return new GameLogin().invoke()
  }

  /**
   * Game location/device params check
   */
  static async gameLoginLocationCheck(loginRefNo, userId) {
    return new GameLoginLocationCheck().invoke({ loginRefNo, userId })
  }

  /**
   * Game logout
   */
  static async gameLogout() {
    return new GameLogout().invoke()
  }

  /**
   * Coins Enquiry
   */
  static async getUserCoinsEnquiry(params) {
    return new GetUserCoinEnquiry().invoke(params)
  }

  /**
   * Get App Configs
   */
  static async getAppConfig(segmentKey) {
    return new GetAppConfig().invoke(segmentKey)
  }

  /**
   * Get App Configs
   */
  static async getAppStaticConfig(segmentKey) {
    return new GetAppStaticConfig().invoke(segmentKey)
  }

  /**
   * Get App Special Series
   */
  static async getAppSpecialSeries(apiConfigKey) {
    return new GetAppSpecialSeries().invoke(apiConfigKey)
  }

  /**
   * Get App Maintenance Status
   */
  static async getAppMaintenanceStatus() {
    return new GetAppMaintenanceStatus().invoke()
  }

  /**
   * Get Remote Assets Config
   */
  static async getRemoteAssetsConfig() {
    return new GetRemoteAssetsConfig().invoke()
  }

  /**
   * Get App Info
   */
  static async getAppInfo(url) {
    return new GetAppInfo().invoke(url)
  }

  /**
   * Change Password Status of the user
   */
  static async getAddCashAmountSuggestions() {
    return new GetAmountSuggestions().invoke()
  }

  /**
   * Redeem Gift Card
   */
  static async redeemGiftCard(payload) {
    return new RedeemGiftCard().invoke(payload)
  }

  /**
   * Post initiate kyc
   */
  static async initiateKyc(payload) {
    return new PostInitKyc().invoke(payload)
  }

  /**
   * Get Cashier screen data
   */
  static async getCashierData(payload) {
    return new GetCashierData().invoke(payload)
  }

  /**
   * Get quiz
   */
  static async getPokerSchoolQuiz(params) {
    return new GetPokerSchoolQuiz().invoke(params)
  }

  /**
   * Get chapter quiz
   */
  static async getPokerSchoolChapterQuiz(params) {
    return new GetPokerSchoolChapterQuiz().invoke(params)
  }

  /**
   * Get free quizzes
   */
  static async getPokerSchoolFreeQuizzes() {
    return new GetPokerSchoolFreeQuizzes().invoke()
  }

  /**
   * Get Courses List
   */
  static async getSchoolCourses(): Promise<Types.APIResult> {
    return new GetSchoolCourses().invoke()
  }

  /**
   * Get Course Details
   */
  static async getSchoolCourseDetails(params): Promise<Types.APIResult> {
    return new GetSchoolCourseDetails().invoke(params)
  }

  /**
   * Get Course Learning Details
   */
  static async getSchoolLearningDetails(): Promise<Types.APIResult> {
    return new GetSchoolLearningDetails().invoke()
  }

  /**
   * Get Courses Chapters Details
   */
  static async getSchoolCoursesChaptersDetails(params): Promise<Types.APIResult> {
    return new GetSchoolCoursesChaptersDetails().invoke(params)
  }

  /**
   * Get school progress
   */
  static async getPokerSchoolUserProgress() {
    return new GetPokerSchoolUserProgress().invoke()
  }

  /**
   * Post user details
   */
  static async postUserSchoolProgress(payload) {
    return new PostUserSchoolProgress().invoke(payload)
  }

  /**
   * Get School Home screen sections
   */
  static async getSchoolHomeScreen() {
    return new GetSchoolHomeScreen().invoke()
  }

  /**
   * Get School Free Lessons
   */
  static async getSchoolFreeLessons(params): Promise<Types.APIResult> {
    return new GetSchoolFreeLessons().invoke(params)
  }

  /**
   * Get Chapter Details
   */
  static async getSchoolChapterDetails(params): Promise<Types.APIResult> {
    return new GetSchoolChapterDetails().invoke(params)
  }

  /**
   * Get Feed Details
   */
  static async getSchoolFeedDetails() {
    return new GetSchoolFeeds().invoke()
  }

  /**
   * Get school video rating
   */
  static async getSchoolVideoRating(params) {
    return new GetPokerSchoolVideoRating().invoke(params)
  }

  /**
   * Get school last seen course component
   */
  static async getPokerSchoolLastSeenCourseComponent() {
    return new GetPokerSchoolLastSeenCourseComponent().invoke()
  }

  /**
   * Get school badge header component
   */
  static async getPokerSchoolBadgeHeader() {
    return new GetSchoolBadgeHeader().invoke()
  }

  /**
   * Get school earned badges
   */
  static async getPokerSchoolEarnedBadge() {
    return new GetSchoolEarnedBadge().invoke()
  }

  /**
   * Get school badge info on login
   */
  static async getPokerSchoolBadgeInfo() {
    return new GetPokerSchoolBadgeInfo().invoke()
  }

  /**
   * Post user video rating
   */
  static async postSchoolVideoRating(payload) {
    return new PostPokerSchoolVideoRating().invoke(payload)
  }

  /**
   * Post user last seen component
   */
  static async postLastSeenCourseComponent(payload) {
    return new PostPokerSchoolLastSeenCourseComponent().invoke(payload)
  }

  /**
   * Get fantasy game url
   */
  static async getFantasyGameUrl(): Promise<Types.DefaultResult> {
    return new GetFantasyGameUrl().invoke()
  }

  /**
   * Post User sign-in creds
   */
  static async postUserSignInCreds(payload) {
    return new PostUserSignInCreds().invoke(payload)
  }

  /**
   * Post User send otp
   */
  static async postUserSendOTP(payload) {
    return new PostUserSendOTP().invoke(payload)
  }

  /**
   * Post Legacy User activate send otp
   */
  static async postLegacyUserActivateSendOTP(payload) {
    return new PostLegacyUserActivateSendOtp().invoke(payload)
  }

  /**
   * Post Legacy User activate init
   */
  static async postLegacyUserActivateInit(payload) {
    return new PostLegacyUserActivateInit().invoke(payload)
  }

  /**
   * Post Legacy User activate update
   */
  static async postLegacyUserActivateUpdate(payload) {
    return new PostLegacyUserActivateUpdate().invoke(payload)
  }

  /**
   * Post User change password
   */
  static async putChangePassword(payload) {
    return new PutChangePassword().invoke(payload)
  }

  /**
   * Post User update password
   */
  static async postUpdatePassword(payload) {
    return new PostUpdatePassword().invoke(payload)
  }

  /**
   * Post User forget password
   */
  static async putForgetPassword(payload) {
    return new PutForgetPassword().invoke(payload)
  }

  /**
    * Post User sign-in otp
   */
  static async postUserSignInOTP(payload) {
    return new PostUserSignInOTP().invoke(payload)
  }

  /**
   * Post User signup otp
   */
  static async postUserSignupOTP(payload) {
    return new PostUserSignupOTP().invoke(payload)
  }

  /**
   * Get Banned and non-banned states
   */
  static async getStatesList(): Promise<Types.DefaultResult> {
    return new GetStatesList().invoke()
  }

  /**
   * Delete debit card
   */
  static async deleteCard(payload): Promise<Types.DefaultResult> {
    return new DeleteCard().invoke(payload)
  }

  /**
   * Get finished leaderboards
   */
  static async getFinishedLeaderBoard(payload): Promise<Types.DefaultResult> {
    return new GetFinishedLeaderboard().invoke(payload)
  }

  /**
   * Get table specific leaderboard
   */
  static async getLeaderboardForTable(payload): Promise<Types.DefaultResult> {
    return new GetLeaderboardForTable().invoke(payload)
  }

  /**
   * update firebase device token
   */
  static async updateFirebaseDeviceToken(payload): Promise<Types.DefaultResult> {
    return new PutUpdateFirebaseDeviceToken().invoke(payload)
  }

  /**
   * getLeaderBoardEarningDetails
   */
  static async getLeaderBoardEarningDetails(): Promise<Types.DefaultResult> {
    return new GetUserLeaderboardEarningsDetails().invoke()
  }

  /**
   * getLeaderboardWinningLedger
   */
  static async getLeaderboardWinningLedger(payload): Promise<Types.DefaultResult> {
    return new GetLeaderboardWinningLedger().invoke(payload)
  }

  /**
   * getFTDBonusLedger
   */
  static async getFTDBonusLedger(payload): Promise<Types.DefaultResult> {
    return new GetFtdBonusLedger().invoke(payload)
  }

  /**
   * getFTDBonusOverview
   */
  static async getFTDBonusOverview(): Promise<Types.DefaultResult> {
    return new GetFtdBonusOverview().invoke()
  }

  /**
   * get user joined rooms
  */
  static async getUserJoinedRooms(payload): Promise<Types.APIResult> {
    return new GetUserJoinedRooms().invoke(payload)
  }

  /**
   * Game login
   */
  static async getOfflineTournamentRegStatus(params) {
    return new OfflineTournamentRegStatus().invoke(params)
  }

  /**
   * Post User sign-in Truecaller
   */
  static async postUserSignInTrueCaller(payload) {
    return new PostUserSigninTrueCaller().invoke(payload)
  }

  /**
   * Get is username available
   */
  static async getIsUsernameAvailable(payload) {
    return new GetIsUsernameAvailable().invoke(payload)
  }

  /**
   * Post signup bonus code
   */
  static async postSignupBonusCode(payload) {
    return new PostSignupBonusCode().invoke(payload)
  }

  /**
    * Get App Remote poker school config
    */
  static async getAppRemotePokerSchoolConfig() {
    return new GetAppRemotePokerSchoolConfig().invoke()
  }

  static async getActiveLeaderboards(payload) {
    return new GetActiveLeaderboards().invoke(payload)
  }

  /**
   * get new game lobby listing
   */
  static async getLobbyList(payload): Promise<Types.APIResult> {
    return new GetLobbyList().invoke(payload)
  }

  /**
   * Get cash game lobby listing
   */
  static async getCashGames(payload): Promise<Types.APIResult> {
    return new GetCashGames().invoke(payload)
  }

  /**
   * get new game lobby listing
   */
  static async getTableList(payload): Promise<Types.APIResult> {
    return new GetTableList().invoke(payload)
  }

  /**
   * get coin summary BB list
   */
  static async getCoinsEnquiryFiltersList() {
    return new GetCoinsEnquiryFiltersList().invoke()
  }

  /**
   * Get Target Details
   */
  static async getTargetDetails(params) {
    return new GetTargetDetails().invoke(params)
  }

  /**
   * Get Recent Claims
   */
  static async getRecentClaims(params) {
    return new GetRecentClaims().invoke(params)
  }

  /**
   * Get target coins details
   */
  static async getTargetCoinsDetails(params) {
    return new GetTargetCoinsDetails().invoke(params)
  }

  /**
   * Get User target summary
   */
  static async getUserTargetSummary() {
    return new GetUserTargetSummary().invoke()
  }

  /**
   * Put Target Seen
   */
  static async putTargetSeen(params) {
    return new PutTargetSeen().invoke(params)
  }

  /*
  * Get User expired targets
  */
  static async getExpiredTargets(params) {
    return new GetExpiredTargets().invoke(params)
  }

  /**
   * Post Claim milestone
   */
  static async postClaimTargetMilestone(params) {
    return new PostClaimTargetMilestone().invoke(params)
  }

  /**
   * get user display segments
   */
  static async getUserDisplaySegments() {
    return new GetUserDisplaySegments().invoke()
  }
  /**
   * get user display segments
   */

  static async getPokerShuffleData() {
    return new GetPokerShuffleData().invoke()
  }
}
