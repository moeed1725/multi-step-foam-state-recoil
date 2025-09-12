import { atom } from "recoil";

const localStorageEffect = (key) => ({ setSelf, onSet }) => {
  if (typeof window === "undefined") return;
  const saved = localStorage.getItem(key);
  if (saved != null) setSelf(JSON.parse(saved));

  onSet((newVal, _, isReset) => {
    if (isReset) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(newVal));
  });
};

export const themeState = atom({
  key: "themeState",
  default: "light",
  effects: [localStorageEffect("rw_theme")],
});

export const stepState = atom({
  key: "stepState",
  default: 1,
  effects: [localStorageEffect("rw_step")],
});

export const formState = atom({
  key: "formState",
  default: {
    personal: { name: "", email: "", age: "" },
    prefs: {
      themePref: "light",
      budget: 1000,
      interests: [],
      notifications: { email: false, sms: false, push: false },
    },
  },
  effects_UNSTABLE: [localStorageEffect("rw_form")],
});
