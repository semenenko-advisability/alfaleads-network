import { makeAutoObservable } from "mobx";

class NavMenuStore {
  isOpen: boolean = false;
  isClosing: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  toggleMenu = (value: boolean) => {
    if (!value && this.isOpen) {
      this.isClosing = true;
      setTimeout(() => {
        this.isOpen = false;
        this.isClosing = false;
      }, 800); //total animation duration
    } else if (value) {
      this.isOpen = true;
      this.isClosing = false;
    }
  };
}

export const navMenuStore = new NavMenuStore();
