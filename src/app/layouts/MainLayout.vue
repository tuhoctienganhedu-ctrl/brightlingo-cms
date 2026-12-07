<template>
  <div class="flex flex-col md:flex-row min-h-screen bg-[#F4F1EB] text-[#1D2A2E] font-sans antialiased">
    <!-- Mobile Header Bar (Visible on mobile only < md) -->
    <header
      class="md:hidden sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-[#1D2A2E] text-white border-b border-[#2C3B40] shadow-xs select-none"
    >
      <div class="flex items-center gap-2.5">
        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          type="button"
          class="p-2 -ml-1 rounded-lg text-[#D5DCDE] hover:text-white hover:bg-[#27373C] transition-colors focus:outline-none"
          aria-label="Mở menu quản trị"
        >
          <svg
            v-if="!isMobileMenuOpen"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg
            v-else
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <!-- Brand Icon & Name Mobile -->
        <router-link to="/dashboard" class="flex items-center gap-2 text-decoration-none">
          <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true" class="shrink-0">
            <path
              d="M15 6h24a11 11 0 0 1 11 11v10a11 11 0 0 1-11 11H24l-9 8v-8.6A11 11 0 0 1 4 27V17A11 11 0 0 1 15 6z"
              fill="#FFFFFF"
            ></path>
            <path
              d="M37 28h13a9 9 0 0 1 9 9v6a9 9 0 0 1-6 8.5V58l-7.5-5.5H37a9 9 0 0 1-9-9v-6.5a9 9 0 0 1 9-9z"
              fill="#E8873A"
              stroke="#1D2A2E"
              stroke-width="3"
            ></path>
          </svg>
          <span class="font-serif font-bold text-[17px] text-white tracking-tight">EngNest CMS</span>
        </router-link>
      </div>

      <!-- Right Action Mobile (Leads badge + Avatar) -->
      <div class="flex items-center gap-2">
        <router-link
          v-if="newLeadsCount > 0"
          to="/leads"
          class="bg-[#E8873A] text-[#1D2A2E] text-[11px] font-bold px-2 py-0.5 rounded-full leading-none flex items-center gap-1 text-decoration-none"
        >
          <span>{{ newLeadsCount }}</span>
          <span class="hidden xs:inline">tư vấn</span>
        </router-link>
        <div
          class="w-7 h-7 rounded-full bg-[#0B6E6E] text-white text-[11px] font-bold flex items-center justify-center shrink-0"
        >
          AD
        </div>
      </div>
    </header>

    <!-- Mobile Backdrop Overlay -->
    <div
      v-if="isMobileMenuOpen"
      @click="isMobileMenuOpen = false"
      class="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden transition-opacity duration-300"
      aria-hidden="true"
    ></div>

    <!-- Sidebar (Desktop Fixed / Mobile Off-canvas Drawer) -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-[#1D2A2E] text-[#D5DCDE] p-4 flex flex-col justify-between min-h-screen border-r border-[#2C3B40] select-none transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:z-auto md:w-64 md:shrink-0 overflow-y-auto',
        isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
      ]"
    >
      <div class="flex flex-col gap-5">
        <!-- Logo & Branding & Close Button on Mobile -->
        <div class="flex items-center justify-between px-2 pt-2">
          <div class="flex items-center gap-2.5">
            <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true" class="shrink-0">
              <path
                d="M15 6h24a11 11 0 0 1 11 11v10a11 11 0 0 1-11 11H24l-9 8v-8.6A11 11 0 0 1 4 27V17A11 11 0 0 1 15 6z"
                fill="#FFFFFF"
              ></path>
              <path
                d="M37 28h13a9 9 0 0 1 9 9v6a9 9 0 0 1-6 8.5V58l-7.5-5.5H37a9 9 0 0 1-9-9v-6.5a9 9 0 0 1 9-9z"
                fill="#E8873A"
                stroke="#1D2A2E"
                stroke-width="3"
              ></path>
            </svg>
            <div class="flex flex-col leading-tight">
              <span class="font-serif font-bold text-[21px] text-white tracking-tight">EngNest</span>
              <span class="text-[13px] text-[#AEB8BB]">Quản trị</span>
            </div>
          </div>

          <!-- Close button for mobile drawer -->
          <button
            @click="isMobileMenuOpen = false"
            type="button"
            class="md:hidden p-1.5 rounded-lg text-[#AEB8BB] hover:text-white hover:bg-[#27373C] transition-colors"
            aria-label="Đóng menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- Navigation Menu -->
        <nav aria-label="Quản trị" class="flex flex-col gap-1 text-[15px] font-medium">
          <!-- Tổng quan -->
          <router-link
            to="/dashboard"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/dashboard')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path>
            </svg>
            <span>Tổng quan</span>
          </router-link>

          <!-- Ebook & Khóa học -->
          <router-link
            to="/courses"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/courses')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <rect x="3" y="5" width="18" height="14" rx="3"></rect>
              <path d="M10 9.5v5l4.5-2.5z"></path>
            </svg>
            <span>Ebook &amp; Khóa học</span>
          </router-link>

          <!-- Danh mục Ebook & Khóa học -->
          <router-link
            to="/courses/categories"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/courses/categories')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <path d="M4 6h16M4 12h16M4 18h10"></path>
            </svg>
            <span>Danh mục sản phẩm</span>
          </router-link>

          <!-- Đơn hàng -->
          <router-link
            to="/orders"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/orders')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <path d="M6 3h12l2 4H4zM4 7v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7M9 11h6"></path>
            </svg>
            <span>Đơn hàng</span>
          </router-link>

          <!-- Yêu cầu tư vấn -->
          <router-link
            to="/leads"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center justify-between gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/leads')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <span class="flex items-center gap-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path>
              </svg>
              <span>Yêu cầu tư vấn</span>
            </span>
            <span v-if="newLeadsCount > 0" class="bg-[#E8873A] text-[#1D2A2E] text-[13px] font-bold px-2 py-0.5 rounded-full leading-none">
              {{ newLeadsCount }}
            </span>
          </router-link>

          <!-- Mã giảm giá -->
          <router-link
            to="/coupons"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/coupons')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <path d="M3 12V4h8l10 10-8 8z"></path>
              <circle cx="7.5" cy="8.5" r="1.5"></circle>
            </svg>
            <span>Mã giảm giá</span>
          </router-link>

          <!-- Bài viết (Vô hiệu hóa - Giai đoạn 2) -->
          <div
            title="Tính năng phát triển ở Giai đoạn 2"
            class="flex items-center justify-between gap-3 h-[46px] px-3 rounded-[10px] text-[#AEB8BB] opacity-60 cursor-not-allowed select-none"
          >
            <span class="flex items-center gap-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
                <path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"></path>
              </svg>
              <span>Bài viết</span>
            </span>
            <span class="bg-[#33403F] text-[#D5DCDE] text-[12px] font-bold px-1.5 py-0.5 rounded leading-none">
              GĐ 2
            </span>
          </div>

          <!-- Divider -->
          <div class="h-[1px] bg-[#33403F] my-2"></div>

          <!-- Email bàn giao -->
          <router-link
            to="/settings/email"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/settings/email') || isActive('/email-templates')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <rect x="3" y="6" width="18" height="13" rx="2"></rect>
              <path d="M3 10h18M7 15h3"></path>
            </svg>
            <span>Email bàn giao</span>
          </router-link>

          <!-- Chính sách & Hỏi đáp -->
          <router-link
            to="/settings/policy-faq"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/settings/policy-faq')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <span>Chính sách & Hỏi đáp</span>
          </router-link>

          <!-- Giao diện & Banner -->
          <router-link
            to="/settings"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/settings') || isActive('/banners')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <rect x="3" y="3" width="18" height="18" rx="2"></rect>
              <path d="M3 9h18M9 21V9"></path>
            </svg>
            <span>Giao diện & Banner</span>
          </router-link>

          <!-- SEO & Google -->
          <router-link
            to="/seo"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/seo')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="m20 20-3.5-3.5"></path>
            </svg>
            <span>SEO & Google</span>
          </router-link>

          <!-- Nhật ký hoạt động -->
          <router-link
            to="/audit-logs"
            @click="isMobileMenuOpen = false"
            :class="[
              'flex items-center gap-3 h-[46px] px-3 rounded-[10px] transition-colors',
              isActive('/audit-logs')
                ? 'bg-[#0B6E6E] text-white font-semibold'
                : 'text-[#D5DCDE] hover:bg-[#27373C] hover:text-white'
            ]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path>
              <path d="M14 3v5h5M9 13h6M9 17h4"></path>
            </svg>
            <span>Nhật ký hoạt động</span>
          </router-link>
        </nav>
      </div>

      <!-- User footer profile -->
      <div class="pt-4 border-t border-[#33403F] mt-6">
        <div class="flex items-center justify-between p-2 rounded-lg bg-[#27373C]/60 text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <div class="w-7 h-7 rounded-full bg-[#0B6E6E] text-white font-bold flex items-center justify-center shrink-0">
              AD
            </div>
            <div class="truncate leading-tight">
              <div class="text-[#D5DCDE] font-semibold truncate">{{ adminUser.name || 'Admin User' }}</div>
              <div class="text-[11px] text-[#AEB8BB] truncate">{{ adminUser.email || 'admin@engnest.vn' }}</div>
            </div>
          </div>
          <button
            @click="handleLogout"
            title="Đăng xuất"
            class="p-1.5 text-[#AEB8BB] hover:text-red-400 hover:bg-[#33403F] rounded transition-colors cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content Outlet Area -->
    <main class="flex-1 min-w-0 bg-[#F4F1EB] overflow-y-auto">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@modules/auth/store/auth.store";
import { leadApi } from "@modules/leads/api/lead.api";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const newLeadsCount = ref(0);
const isMobileMenuOpen = ref(false);

const adminUser = computed(() => authStore.user || { name: "Quản trị viên", email: "admin@engnest.vn" });

async function fetchNewLeadsCount() {
  try {
    newLeadsCount.value = await leadApi.getNewCount();
  } catch {
    newLeadsCount.value = 0;
  }
}

watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false;
    fetchNewLeadsCount();
  },
);

watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }
});

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false;
  }
};

onMounted(() => {
  fetchNewLeadsCount();
  if (typeof window !== "undefined") {
    window.addEventListener("keydown", handleKeydown);
  }
});

onUnmounted(() => {
  if (typeof window !== "undefined") {
    window.removeEventListener("keydown", handleKeydown);
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});

function isActive(path: string): boolean {
  if (path === "/dashboard") {
    return route.path === "/dashboard";
  }
  if (path === "/settings") {
    return route.path === "/settings" || route.path === "/banners";
  }
  if (path === "/courses/categories") {
    return route.path.startsWith("/courses/categories");
  }
  if (path === "/courses") {
    return (
      route.path === "/courses" ||
      (route.path.startsWith("/courses/") &&
        !route.path.startsWith("/courses/categories"))
    );
  }
  return route.path === path || route.path.startsWith(path + "/");
}

async function handleLogout() {
  await authStore.logout();
  router.push("/login");
}
</script>
