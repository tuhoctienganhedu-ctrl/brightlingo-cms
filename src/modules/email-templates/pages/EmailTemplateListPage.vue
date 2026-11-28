<template>
  <div class="p-6 md:p-8 pb-14 flex flex-col gap-5 max-w-[1440px] mx-auto min-h-full font-sans text-[#1D2A2E]">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="m-0 font-serif font-bold text-[32px] text-[#1D2A2E] leading-tight">
          Mẫu Email Tự Động
        </h1>
        <p class="m-0 text-[#4C5A60] text-[15px] mt-0.5">
          Mẫu thư tự động gửi link học liệu sau khi thanh toán.
        </p>
      </div>
    </div>

    <!-- Email Templates Table Card -->
    <div class="bg-[#FFFEFA] border border-[#E5E0D7] rounded-xl overflow-hidden">
      <div class="px-5 py-4 border-b border-[#E5E0D7]">
        <h2 class="text-base font-bold text-[#1D2A2E]">
          Mẫu Email tự động
        </h2>
        <p class="text-xs text-[#7A878D] mt-0.5">
          Các mẫu thư gửi tự động khi học viên hoàn tất thanh toán hoặc đăng ký nhận tài liệu.
        </p>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr class="text-[#7A878D] border-b border-[#E5E0D7] bg-[#FAF7F2] text-xs uppercase tracking-wider">
              <th class="py-3 px-4 font-bold text-left">Tên Template</th>
              <th class="py-3 px-3 font-bold text-left">Mã Key</th>
              <th class="py-3 px-3 font-bold text-left">Tiêu đề (Subject)</th>
              <th class="py-3 px-3 font-bold text-left">Trạng thái</th>
              <th class="py-3 px-4 font-bold text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EFEBE4]">
            <tr
              v-for="tpl in templates"
              :key="tpl.id"
              class="hover:bg-[#FAF7F2]/60 transition-colors"
            >
              <td class="py-3.5 px-4 font-bold text-[#1D2A2E]">{{ tpl.title }}</td>
              <td class="py-3.5 px-3 font-mono text-[#0B6E6E] text-xs">{{ tpl.template_key }}</td>
              <td class="py-3.5 px-3 text-[#4C5A60] max-w-[280px] truncate">{{ tpl.subject }}</td>
              <td class="py-3.5 px-3">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E5F5EC] text-[#1F7A4C]">
                  Đang sử dụng
                </span>
              </td>
              <td class="py-3.5 px-4 text-right">
                <router-link
                  :to="`/email-templates/${tpl.id}`"
                  class="h-8 px-3 rounded-lg border border-[#0B6E6E] bg-white text-[#0B6E6E] hover:bg-[#E3F1EF] font-semibold text-xs inline-flex items-center transition-colors"
                >
                  Chỉnh sửa mẫu thư
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { emailTemplateApi } from "../api/email-template.api";
import type { EmailTemplate } from "../types/email-template.types";

const templates = ref<EmailTemplate[]>([]);
onMounted(async () => {
  try {
    templates.value = await emailTemplateApi.getTemplates();
  } catch (err) {
    console.error("Failed to fetch email templates", err);
  }
});
</script>
