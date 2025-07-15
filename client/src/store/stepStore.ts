import { makeAutoObservable } from "mobx";

class StepStore {
  currentStep: number = 2;

  constructor() {
    makeAutoObservable(this);
  }

  setCurrentStep(step: number) {
    this.currentStep = step;
  }
}

export const stepStore = new StepStore();
