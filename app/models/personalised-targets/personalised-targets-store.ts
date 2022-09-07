import { types } from "mobx-state-tree";
import { withRootStore } from "../extensions/with-root-store";

export const PersonalisedTargetModel = types
  .model('PersonalisedTargetModel')
  .extend(withRootStore)
  .volatile(() => ({
      isNextActiveTargetModalSeen: false
  }))
  .actions((self) => ({

  }))
