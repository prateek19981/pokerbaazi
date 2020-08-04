import { flow, getEnv, types } from "mobx-state-tree";
import { CashGamesItemModel } from "./cash-games-item";

export const CashGameModel = types
  .model("CashGameModel")
  .props({
    list: types.optional(types.array(CashGamesItemModel), []),
    isLoading: false
  })
  .actions(self => {
    const setList = list => {
      self.list = list;
      self.isLoading = false;
    };
    const getCashGameList = flow(function* (lobbyId) {
      self.isLoading = true;
      const lobbyConnector = getEnv(self).lobbyConnector;
      try {
        // @ts-ignore
        lobbyConnector.on("tableGroupListResponse", data => self.setList(data));
        yield lobbyConnector.getTableGroupList(lobbyId, 1);
      } catch (err) {
        self.isLoading = false;
        console.log("Error at getCashGameList: ", err);
      }
    });
    return { getCashGameList, setList };
  });
