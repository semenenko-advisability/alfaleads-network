import { action, makeAutoObservable } from "mobx";

class StepStore {
  currentStep: number = 1;
  isFormSubmitted: boolean = false;

  constructor() {
    makeAutoObservable(this, {
      setCurrentStep: action,
      setIsFormSubmitted: action,
    });
  }

  setCurrentStep(step: number) {
    this.currentStep = step;
  }

  setIsFormSubmitted(isSubmitted: boolean) {
    this.isFormSubmitted = isSubmitted;
  }
}

export const stepStore = new StepStore();
