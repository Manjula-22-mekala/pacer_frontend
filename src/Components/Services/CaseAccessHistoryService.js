import { getCurrentTime } from "./DateTIme";

export const CaseAccessHistoryService = (cin, amount) => ({
  user: { id: sessionStorage.getItem("userId") },
  courtCase: { cin },
  accessTime: getCurrentTime(),
  charge: amount
});
