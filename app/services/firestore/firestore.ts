import firestore from '@react-native-firebase/firestore'
import { Logger } from '@baazi-games/rn-services-logger'

export class Firestore {

  /**
   *
   *
   * @static
   * @memberof FirestoreService
   */
  static rootStore
  static userId

  static init = (rootStore) => {
    Logger.info('Initialising root store for Firestore')
    Firestore.rootStore = rootStore
  }

  static async getUserData() {
    if (this.rootStore.AuthStore.userId) {
      const userDoc = await firestore().collection('user').doc(this.rootStore.AuthStore.userId.toString())
      if (!userDoc) {
        return null
      }
      const userData = await userDoc.get()
      if (userData?.exists && userData?.data()) {
        console.log("fireStore User Data",
          JSON.stringify({
            userData: userData.data()
          }, null, 2)
        )
        return userData.data()
      } else {
        Logger.error('user data for firestore not found')
      }
    }
    return null
  }

  static async updateUserData(userData, merge = true) {
    if (this.rootStore.AuthStore.userId) {
      const userDoc = await firestore().collection('user').doc(this.rootStore.AuthStore.userId.toString())
      if (userDoc) {
        await userDoc.set(userData, { merge })
      } else {
        Logger.error('userDoc for firestore not found')
      }
    }
  }
}
