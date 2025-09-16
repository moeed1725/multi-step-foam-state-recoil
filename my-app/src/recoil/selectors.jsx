import { selector } from "recoil";
import { stepState, formState } from "./atoms";

export const progressSelector = selector({
  key: "progressSelector",
  get: ({ get }) => {
    const step = get(stepState);
    const progress = (step - 1) * 33.333334; // approximate for 3 steps
    return Math.round(progress); // capital M
  },
});


export const ageCategorySelector = selector({
  key: "ageCategorySelector",
  get: ({ get }) => {
    const age = Number(get(formState).personal.age) || 0;
    return age < 18 ? "Child" : "Adult";
  },
});

export const budgetCategorySelector = selector({
  key: "budgetCategorySelector",
  get: ({ get }) => {
    const budget = get(formState).prefs.budget;
    if (budget < 1500) return "Low";
    if (budget < 3500) return "Medium";
    return "High";
  },
});
