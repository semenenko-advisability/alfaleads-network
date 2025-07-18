import { makeAutoObservable } from "mobx";

class NavMenuStore {
  isOpen: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  toggleMenu = (value: boolean) => {
    this.isOpen = value;
  };
}

export const navMenuStore = new NavMenuStore();
