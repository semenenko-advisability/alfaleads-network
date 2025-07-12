import { makeAutoObservable } from "mobx";

class FAQSearchStore {
  searchValue: string = "";

  constructor() {
    makeAutoObservable(this);
  }

  setSearchValue(value: string) {
    this.searchValue = value;
  }
}

export const faqSearchStore = new FAQSearchStore();
