import { types } from 'mobx-state-tree'

export type StatusType = 'idle' | 'pending' | 'done' | 'error'

/**
 * Adds a status field to the model often for tracking account-api-invokes access.
 *
 * This property is a string which can be observed, but will not
 * participate in any serialization.
 *
 * Use this to extend your models:
 *
 * ```ts
 *   types.model("MyModel")
 *     .props({})
 *     .actions(self => ({}))
 *     .extend(withStatus) // <--- time to shine baby!!!
 * ```
 *
 * This will give you these 3 options:
 *
 *   .status            // returns a string
 *   .status = "done"   // change the status directly
 *   .setStatus("done") // change the status and trigger an mst action
 */
export const withStatus = (self) => {
  /**
   * The observable backing store for the status field.
   */
  // const status: IObservableValue<string> = observable.box('idle')

  return {
    state: {
      statusValue: 'idle'
    },
    views: {
      get status() {
        return self.statusValue
      }
    },
    actions: {
      /**
       * Set the status to something new.
       *
       * @param value The new status.
       */
      setStatus(value: StatusType) {
        self.statusValue = value
      },
    },
  }
}
