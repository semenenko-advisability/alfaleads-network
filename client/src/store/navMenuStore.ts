import { makeAutoObservable, action, runInAction } from "mobx";

class NavMenuStore {
  isOpen: boolean = false;
  isClosing: boolean = false;

  constructor() {
    makeAutoObservable(this, {
      toggleMenu: action,
    });
  }

  toggleMenu = (value: boolean) => {
    if (!value && this.isOpen) {
      this.isClosing = true;
      setTimeout(() => {
        runInAction(() => {
          this.isOpen = false;
          this.isClosing = false;
        });
      }, 800); // total animation duration
    } else if (value) {
      this.isOpen = true;
      this.isClosing = false;
    }
  };
}

export const navMenuStore = new NavMenuStore();
