import firestore from '@react-native-firebase/firestore'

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
    console.log('Initialising root store for Firestore')
    Firestore.rootStore = rootStore
  }

  static async getUserSessionCount() {
    console.log('getUserSessionCount')
    if (this.rootStore.AuthStore.userId) {
      this.userId = this.rootStore.AuthStore.userId
      console.log('getUserSessionCount for userId ', this.userId)

      const userDoc = await firestore().collection('user').doc(this.userId.toString())
      if (!userDoc) {
        console.error('userDoc not found')
      }
      const userData = await userDoc.get()
      console.log(userData)
      if (userData?.exists && userData?.data() && userData?.data().appSessionCount) {
        return Number(userData?.data().appSessionCount)
      }
    }
    return 0
  }

  static async updateUserSessionCount(appSessionCount: number) {
    console.log('updateUserSessionCount', { appSessionCount })
    if (this.rootStore.AuthStore.userId) {
      this.userId = this.rootStore.AuthStore.userId
      console.log('updateUserSessionCount for userId ', this.userId)

      const userDoc = await firestore().collection('user').doc(this.userId.toString())
      if (!userDoc) {
        console.error('userDoc not found')
      }
      await userDoc.set({
        appSessionCount,
      }, {
        merge: true
      })
    }
  }
}
