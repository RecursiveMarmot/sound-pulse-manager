<template>
  <div class="register-container">
    <div class="register-card">
      <div class="register-header">
        <img src="/favicon.svg" alt="logo" />
        <h1>加入 SoundPulse</h1>
        <p>创建您的账号以开启音乐之旅</p>
      </div>
      <a-form :model="formState" @finish="handleRegister" layout="vertical" ref="formRef">
        <a-form-item
          label="账号"
          name="userAccount"
          :rules="[
            { required: true, message: '请输入账号' },
            { min: 4, message: '账号长度不少于4位' }
          ]"
        >
          <a-input v-model:value="formState.userAccount" placeholder="4-16位字母或数字">
            <template #prefix><user-outlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item
          label="昵称"
          name="userName"
          :rules="[{ required: true, message: '请输入昵称' }]"
        >
          <a-input v-model:value="formState.userName" placeholder="用户昵称">
            <template #prefix><idcard-outlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item
          label="邮箱"
          name="mail"
          :rules="[
            { required: true, message: '请输入电子邮箱' },
            { type: 'email', message: '请输入有效的邮箱格式' }
          ]"
        >
          <a-input v-model:value="formState.mail" placeholder="example@mail.com">
            <template #prefix><mail-outlined /></template>
          </a-input>
        </a-form-item>
        <a-form-item
          label="验证码"
          name="verifyCode"
          :rules="[{ required: true, message: '请输入验证码' }]"
        >
          <div style="display: flex; gap: 8px">
            <a-input v-model:value="formState.verifyCode" placeholder="6位验证码">
              <template #prefix><safety-outlined /></template>
            </a-input>
            <a-button :disabled="!!countdown" @click="sendCode" style="width: 120px">
              {{ countdown ? `${countdown}s` : '获取验证码' }}
            </a-button>
          </div>
        </a-form-item>
        <a-form-item
          label="密码"
          name="userPassword"
          :rules="[{ required: true, message: '请输入密码' }, { min: 8, message: '密码长度不少于8位' }]"
        >
          <a-input-password v-model:value="formState.userPassword" placeholder="请输入密码">
            <template #prefix><lock-outlined /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" :loading="loading" block size="large">
            立即注册
          </a-button>
        </a-form-item>
      </a-form>
      <div class="register-footer">
        <span>已有账号？ <router-link to="/user/login">返回登录</router-link></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  SafetyOutlined,
  IdcardOutlined
} from '@ant-design/icons-vue';
import { userRegister, sendVerifyMail } from '@/api/user';

const router = useRouter();
const loading = ref(false);
const countdown = ref(0);
const formRef = ref();
let timer = null;

const formState = reactive({
  userAccount: '',
  userName: '',
  mail: '',
  userPassword: '',
  verifyCode: '',
});

const sendCode = async () => {
  if (!formState.mail) {
    message.warning('请先输入邮箱');
    return;
  }
  try {
    await sendVerifyMail({ mail: formState.mail });
    message.success('验证码已发送，请查收邮件');
    countdown.value = 60;
    timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) {
        clearInterval(timer);
      }
    }, 1000);
  } catch (error) {
    // Error handled
  }
};

const handleRegister = async () => {
  loading.value = true;
  try {
    await userRegister(formState);
    message.success('注册成功，请登录');
    router.push('/user/login');
  } catch (error) {
    // Error handled
  } finally {
    loading.value = false;
  }
};

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow-y: auto;
  padding: 20px 0;
}
.register-card {
  width: 450px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  margin-top: 20px;
  margin-bottom: 20px;
}
.register-header {
  text-align: center;
  margin-bottom: 30px;
}
.register-header img {
  height: 50px;
  margin-bottom: 12px;
}
.register-header h1 {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}
.register-header p {
  color: #666;
}
.register-footer {
  text-align: center;
  margin-top: 20px;
  color: #666;
}
</style>
