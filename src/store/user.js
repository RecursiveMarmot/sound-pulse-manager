import { defineStore } from 'pinia';
import { getLoginUserInfo, userLogin, userLogout } from '@/api/user';

export const useUserStore = defineStore('user', {
  state: () => ({
    loginUser: null,
  }),
  actions: {
    async login(loginParams) {
      const res = await userLogin(loginParams);
      this.loginUser = res;
      return res;
    },
    async logout() {
      await userLogout();
      this.loginUser = null;
    },
    async fetchLoginUser() {
      try {
        const res = await getLoginUserInfo();
        this.loginUser = res;
      } catch (err) {
        this.loginUser = null;
      }
    },
  },
});
