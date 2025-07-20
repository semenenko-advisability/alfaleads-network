import { makeAutoObservable } from "mobx";

class CookiesModalStore {
  isOpen = false;

  constructor() {
    makeAutoObservable(this);
  }

  toggleModal = (value: boolean) => {
    this.isOpen = value;
  };
}

export const cookiesModalStore = new CookiesModalStore();
