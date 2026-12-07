<template>
  <div class="p-4 sm:p-6 md:p-8 pb-14 flex flex-col gap-4 sm:gap-5 max-w-[1440px] mx-auto min-h-full font-sans text-[#1D2A2E]">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <nav aria-label="Đường dẫn" class="text-sm text-[#4C5A60] flex items-center gap-1.5 mb-1">
          <router-link to="/courses" class="hover:text-[#0B6E6E] transition-colors">
            Ebook &amp; Khóa học
          </router-link>
          <span>/</span>
          <span class="font-medium text-[#1D2A2E]">Danh mục sản phẩm</span>
        </nav>
        <h1 class="m-0 font-serif font-bold text-2xl sm:text-[32px] text-[#1D2A2E] leading-tight">
          Danh mục sản phẩm
        </h1>
        <p class="m-0 text-[#4C5A60] text-[15px] mt-0.5">
          Quản lý nhóm danh mục dùng cho Ebook và Khóa học trên website &amp; form tạo sản phẩm.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <button
          v-if="!isLoading && categories.length === 0"
          type="button"
          :disabled="isSeeding"
          @click="seedSuggestedCategories"
          class="h-[44px] sm:h-[46px] px-4 rounded-[10px] border border-[#0B6E6E] bg-white hover:bg-[#E3F1EF]/60 text-[#0B6E6E] font-semibold text-[14.5px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
        >
          {{ isSeeding ? "Đang tạo..." : "Tạo 4 danh mục gợi ý" }}
        </button>
        <button
          type="button"
          @click="openCreateModal"
          class="h-[44px] sm:h-[46px] px-4 sm:px-5 rounded-[10px] bg-[#0B6E6E] hover:bg-[#08585A] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <span>+ Thêm danh mục mới</span>
        </button>
      </div>
    </div>

    <!-- Thông báo lỗi / thành công -->
    <div
      v-if="feedbackMessage"
      :class="[
        'p-3.5 px-4 rounded-[12px] border text-[14px] font-medium',
        feedbackIsError
          ? 'bg-[#FBEAEA] border-[#F3B8B8] text-[#B83232]'
          : 'bg-[#E4F3EA] border-[#A4DBC0] text-[#155C35]',
      ]"
    >
      {{ feedbackMessage }}
    </div>

    <!-- Scope Filter Tabs -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div
        role="group"
        aria-label="Lọc danh mục theo loại sản phẩm"
        class="inline-flex gap-1.5 bg-white border border-[#E5E0D7] rounded-[12px] p-1 shadow-xs overflow-x-auto max-w-full"
      >
        <button
          v-for="tab in SCOPE_FILTER_TABS"
          :key="tab.value"
          type="button"
          @click="scopeFilter = tab.value"
          :class="[
            'h-[36px] px-3.5 rounded-[8px] border-0 font-sans font-semibold text-[14px] cursor-pointer transition-colors whitespace-nowrap',
            scopeFilter === tab.value
              ? 'bg-[#FDF0E3] text-[#B4531A]'
              : 'bg-transparent text-[#4C5A60] hover:text-[#1D2A2E]',
          ]"
        >
          {{ tab.label }} ({{ countByScope(tab.value) }})
        </button>
      </div>
    </div>

    <!-- Category Table -->
    <div class="bg-[#FFFEFA] border border-[#E5E0D7] rounded-[16px] overflow-x-auto shadow-xs">
      <div v-if="isLoading" class="p-10 text-center text-sm text-[#4C5A60]">
        Đang tải danh sách danh mục...
      </div>

      <table v-else class="w-full min-w-[960px] border-collapse text-[15px]">
        <thead>
          <tr class="text-[#4C5A60] border-b border-[#E5E0D7] bg-[#FAF7F2]">
            <th class="py-3 px-4 font-semibold text-left w-[80px]">Thứ tự</th>
            <th class="py-3 px-4 font-semibold text-left">Tên danh mục</th>
            <th class="py-3 px-3 font-semibold text-left">Loại áp dụng</th>
            <th class="py-3 px-3 font-semibold text-left">Đường dẫn (Slug)</th>
            <th class="py-3 px-3 font-semibold text-left">Mô tả</th>
            <th class="py-3 px-3 font-semibold text-center w-[115px]">Số sản phẩm</th>
            <th class="py-3 px-3 font-semibold text-center w-[125px]">Trạng thái</th>
            <th class="py-3 px-4 font-semibold text-right w-[210px]">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filteredCategories.length === 0" class="text-center">
            <td colspan="8" class="py-12 text-[#8C989C]">
              {{
                categories.length === 0
                  ? 'Chưa có danh mục nào trong cơ sở dữ liệu. Bấm “+ Thêm danh mục mới” hoặc “Tạo 4 danh mục gợi ý” để bắt đầu.'
                  : 'Không có danh mục nào phù hợp với bộ lọc loại sản phẩm đang chọn.'
              }}
            </td>
          </tr>
          <tr
            v-else
            v-for="category in filteredCategories"
            :key="category.id"
            :class="[
              'border-b border-[#EFEBE4] transition-colors',
              category.is_hidden ? 'bg-[#F5F2EB]/70 opacity-80' : 'hover:bg-[#FAF7F2]/60',
            ]"
          >
            <td class="py-3.5 px-4">
              <span class="inline-flex min-w-8 justify-center rounded-md bg-[#E3F1EF] px-2 py-0.5 text-[13px] font-bold text-[#085454]">
                {{ category.display_order ?? 0 }}
              </span>
            </td>
            <td class="py-3.5 px-4 font-bold text-[#1D2A2E]">{{ category.name }}</td>
            <td class="py-3.5 px-3 whitespace-nowrap">
              <span
                :class="[
                  'inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-bold',
                  getScopeBadgeClass(category.product_scope),
                ]"
              >
                {{ getScopeLabel(category.product_scope) }}
              </span>
            </td>
            <td class="py-3.5 px-3 font-mono text-[13.5px] text-[#0B6E6E]">/{{ category.slug }}</td>
            <td class="py-3.5 px-3 text-[#4C5A60] text-[14px]">{{ category.description || "—" }}</td>
            <td class="py-3.5 px-3 text-center">
              <span class="inline-flex items-center rounded-full bg-[#F4F1EB] px-2.5 py-0.5 text-[13px] font-semibold text-[#1D2A2E]">
                {{ category.course_count ?? 0 }}
              </span>
            </td>
            <td class="py-3.5 px-3 text-center">
              <span
                :class="[
                  'inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-bold whitespace-nowrap',
                  category.is_hidden
                    ? 'bg-[#ECE8DF] text-[#4C5A60]'
                    : 'bg-[#E4F3EA] text-[#155C35]',
                ]"
              >
                {{ category.is_hidden ? "Đang ẩn" : "Đang hiện" }}
              </span>
            </td>
            <td class="py-3.5 px-4 text-right">
              <div class="inline-flex items-center gap-3">
                <button
                  type="button"
                  :disabled="togglingVisibilityId === category.id"
                  @click="handleToggleVisibility(category)"
                  :class="[
                    'text-[13.5px] font-semibold hover:underline cursor-pointer disabled:opacity-50',
                    category.is_hidden
                      ? 'text-[#155C35]'
                      : (category.course_count ?? 0) > 0
                        ? 'text-[#B4531A]'
                        : 'text-[#4C5A60]',
                  ]"
                  :title="
                    category.is_hidden
                      ? 'Hiển thị lại danh mục trên website'
                      : (category.course_count ?? 0) > 0
                        ? 'Không thể ẩn vì đang có Ebook / Khóa học thuộc danh mục này'
                        : 'Ẩn danh mục này khỏi website'
                  "
                >
                  {{
                    togglingVisibilityId === category.id
                      ? "Đang lưu..."
                      : category.is_hidden
                        ? "Hiện lại"
                        : "Ẩn"
                  }}
                </button>
                <button
                  type="button"
                  @click="openEditModal(category)"
                  class="text-[13.5px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer"
                >
                  Chỉnh sửa
                </button>
                <button
                  type="button"
                  :disabled="deletingId === category.id"
                  @click="handleDeleteCategory(category)"
                  class="text-[13.5px] font-semibold text-[#B83232] hover:underline cursor-pointer disabled:opacity-50"
                >
                  {{ deletingId === category.id ? "Đang xóa..." : "Xóa" }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Thêm / Sửa danh mục -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      @click.self="closeModal"
    >
      <div
        role="dialog"
        aria-modal="true"
        :aria-labelledby="editingCategoryId ? 'edit-cat-title' : 'create-cat-title'"
        class="w-full max-w-lg rounded-[16px] border border-[#E5E0D7] bg-[#FFFEFA] p-6 shadow-2xl"
      >
        <div class="flex items-center justify-between gap-3 border-b border-[#E5E0D7] pb-3.5">
          <h2
            :id="editingCategoryId ? 'edit-cat-title' : 'create-cat-title'"
            class="m-0 font-serif text-xl font-bold text-[#1D2A2E]"
          >
            {{ editingCategoryId ? "Chỉnh sửa danh mục" : "Thêm danh mục Ebook / Khóa học" }}
          </h2>
          <button
            type="button"
            aria-label="Đóng"
            @click="closeModal"
            class="flex size-8 items-center justify-center rounded-lg text-[#4C5A60] hover:bg-[#F4F1EB] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form class="mt-4 space-y-4" @submit.prevent="handleSubmitCategory">
          <div>
            <span class="block text-[13px] font-semibold text-[#1D2A2E] mb-1.5">
              Áp dụng cho <span class="text-[#B83232]">*</span>
            </span>
            <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Phạm vi áp dụng danh mục">
              <button
                v-for="opt in PRODUCT_SCOPE_OPTIONS"
                :key="opt.value"
                type="button"
                role="radio"
                :aria-checked="formState.product_scope === opt.value"
                @click="formState.product_scope = opt.value"
                :class="[
                  'px-3 py-2.5 rounded-[10px] border-[1.5px] text-center text-[13px] font-bold transition-all cursor-pointer',
                  formState.product_scope === opt.value
                    ? opt.activeClass
                    : 'border-[#D8D2C7] bg-white text-[#4C5A60] hover:bg-[#FAF7F2]',
                ]"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <div>
            <label for="category-name" class="block text-[13px] font-semibold text-[#1D2A2E] mb-1.5">
              Tên danh mục <span class="text-[#B83232]">*</span>
            </label>
            <input
              id="category-name"
              v-model="formState.name"
              type="text"
              maxlength="100"
              required
              placeholder="VD: Ebook tự học, Giao tiếp thực tế..."
              @input="handleNameInput"
              class="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D2C7] bg-white text-[14px] text-[#1D2A2E] focus:outline-none focus:border-[#0B6E6E]"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-3">
            <div>
              <label for="category-slug" class="block text-[13px] font-semibold text-[#1D2A2E] mb-1.5">
                Đường dẫn (Slug) <span class="text-[#B83232]">*</span>
              </label>
              <input
                id="category-slug"
                v-model="formState.slug"
                type="text"
                maxlength="50"
                required
                placeholder="ebook-tu-hoc"
                @input="isManualSlug = true"
                class="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D2C7] bg-white font-mono text-[13.5px] text-[#0B6E6E] focus:outline-none focus:border-[#0B6E6E]"
              />
            </div>

            <div>
              <label for="category-order" class="block text-[13px] font-semibold text-[#1D2A2E] mb-1.5">
                Thứ tự
              </label>
              <input
                id="category-order"
                v-model.number="formState.display_order"
                type="number"
                min="0"
                class="w-full px-3 py-2.5 rounded-[10px] border border-[#D8D2C7] bg-white text-[14px] text-[#1D2A2E] focus:outline-none focus:border-[#0B6E6E]"
              />
            </div>
          </div>

          <div>
            <label for="category-description" class="block text-[13px] font-semibold text-[#1D2A2E] mb-1.5">
              Mô tả ngắn
            </label>
            <textarea
              id="category-description"
              v-model="formState.description"
              rows="3"
              placeholder="Mô tả nội dung nhóm danh mục (không bắt buộc)..."
              class="w-full px-3.5 py-2.5 rounded-[10px] border border-[#D8D2C7] bg-white text-[14px] text-[#1D2A2E] focus:outline-none focus:border-[#0B6E6E]"
            />
          </div>

          <div
            v-if="modalError"
            class="p-3 rounded-[10px] bg-[#FBEAEA] border border-[#F3B8B8] text-[13px] font-medium text-[#B83232]"
          >
            {{ modalError }}
          </div>

          <div class="flex items-center justify-end gap-2.5 pt-2 border-t border-[#E5E0D7]">
            <button
              type="button"
              @click="closeModal"
              class="h-11 px-4 rounded-[10px] border border-[#D8D2C7] bg-white hover:bg-[#FAF7F2] text-[14px] font-semibold text-[#1D2A2E] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="h-11 px-5 rounded-[10px] bg-[#0B6E6E] hover:bg-[#08585A] text-[14px] font-semibold text-white cursor-pointer disabled:opacity-60"
            >
              {{ isSubmitting ? "Đang lưu..." : editingCategoryId ? "Lưu thay đổi" : "Tạo danh mục" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { courseApi } from "../api/course.api";
import type {
  CategoryPayload,
  CategoryProductScope,
  CourseCategory,
} from "../types/course.types";

const PRODUCT_SCOPE_OPTIONS: ReadonlyArray<{
  value: CategoryProductScope;
  label: string;
  activeClass: string;
}> = [
  {
    value: "EBOOK",
    label: "Ebook",
    activeClass: "border-[#E8873A] bg-[#FFF8F0] text-[#B4531A]",
  },
  {
    value: "COURSE",
    label: "Khóa học",
    activeClass: "border-[#0B6E6E] bg-[#E6F2F0] text-[#08585A]",
  },
  {
    value: "BOTH",
    label: "Cả hai",
    activeClass: "border-[#1D2A2E] bg-[#F4F1EB] text-[#1D2A2E]",
  },
];

const SCOPE_FILTER_TABS: ReadonlyArray<{
  value: "ALL" | CategoryProductScope;
  label: string;
}> = [
  { value: "ALL", label: "Tất cả" },
  { value: "EBOOK", label: "Ebook" },
  { value: "COURSE", label: "Khóa học" },
  { value: "BOTH", label: "Ebook & Khóa học" },
];

const SUGGESTED_CATEGORIES: readonly CategoryPayload[] = [
  {
    name: "Ebook & Tự học",
    slug: "ebook-tu-hoc",
    description: "Ebook lộ trình tự học tiếng Anh thực tế tại nhà",
    display_order: 1,
    product_scope: "EBOOK",
  },
  {
    name: "Giao tiếp thực tế",
    slug: "communication",
    description: "Ebook và khóa học phản xạ, phát âm và giao tiếp đời sống",
    display_order: 2,
    product_scope: "BOTH",
  },
  {
    name: "Tiếng Anh công sở",
    slug: "business",
    description: "Giao tiếp họp hành, email và phỏng vấn công việc",
    display_order: 3,
    product_scope: "COURSE",
  },
  {
    name: "Ngữ pháp & Nền tảng",
    slug: "grammar-foundation",
    description: "Xây dựng nền tảng từ vựng, cấu trúc và mất gốc",
    display_order: 4,
    product_scope: "BOTH",
  },
];

const categories = ref<CourseCategory[]>([]);
const scopeFilter = ref<"ALL" | CategoryProductScope>("ALL");
const isLoading = ref(true);

function normalizeScope(raw?: string): CategoryProductScope {
  const s = String(raw || "").toUpperCase();
  if (s === "EBOOK" || s === "COURSE" || s === "BOTH") return s;
  return "BOTH";
}

function getScopeLabel(raw?: string): string {
  const s = normalizeScope(raw);
  if (s === "EBOOK") return "Ebook";
  if (s === "COURSE") return "Khóa học";
  return "Ebook & Khóa học";
}

function getScopeBadgeClass(raw?: string): string {
  const s = normalizeScope(raw);
  if (s === "EBOOK") return "bg-[#FDF0E3] text-[#B4531A]";
  if (s === "COURSE") return "bg-[#E6F2F0] text-[#08585A]";
  return "bg-[#ECE8DF] text-[#1D2A2E]";
}

function countByScope(tab: "ALL" | CategoryProductScope): number {
  if (tab === "ALL") return categories.value.length;
  return categories.value.filter((c) => normalizeScope(c.product_scope) === tab).length;
}

const filteredCategories = computed(() => {
  if (scopeFilter.value === "ALL") return categories.value;
  return categories.value.filter(
    (c) => normalizeScope(c.product_scope) === scopeFilter.value,
  );
});
const isModalOpen = ref(false);
const isSubmitting = ref(false);
const isSeeding = ref(false);
const deletingId = ref<string | null>(null);
const togglingVisibilityId = ref<string | null>(null);
const editingCategoryId = ref<string | null>(null);
const isManualSlug = ref(false);

const feedbackMessage = ref("");
const feedbackIsError = ref(false);
const modalError = ref("");

const formState = ref<CategoryPayload>({
  name: "",
  slug: "",
  description: "",
  display_order: 1,
  product_scope: "EBOOK",
});

function showFeedback(message: string, isError = false) {
  feedbackMessage.value = message;
  feedbackIsError.value = isError;
  setTimeout(() => {
    feedbackMessage.value = "";
  }, 4000);
}

function toSlug(rawText: string): string {
  return rawText
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
}

function extractApiError(err: unknown, fallback: string): string {
  if (err && typeof err === "object" && "response" in err) {
    const responseData = (err as { response?: { data?: { message?: string | string[] } } }).response?.data;
    if (responseData?.message) {
      return Array.isArray(responseData.message)
        ? responseData.message.join(", ")
        : responseData.message;
    }
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}

async function fetchCategories() {
  isLoading.value = true;
  try {
    categories.value = await courseApi.getCategories({ includeHidden: true });
  } catch (err) {
    showFeedback(extractApiError(err, "Không thể tải danh sách danh mục."), true);
  } finally {
    isLoading.value = false;
  }
}

async function handleToggleVisibility(category: CourseCategory) {
  const nextHiddenState = !category.is_hidden;
  const activeCoursesCount = category.course_count ?? 0;

  if (nextHiddenState && activeCoursesCount > 0) {
    showFeedback(
      `Cảnh báo: Không thể ẩn danh mục “${category.name}” vì đang có ${activeCoursesCount} khóa học thuộc danh mục này. Vui lòng chuyển danh mục cho các khóa học đó trước.`,
      true,
    );
    return;
  }

  togglingVisibilityId.value = category.id;
  try {
    await courseApi.setCategoryVisibility(category.id, nextHiddenState);
    showFeedback(
      nextHiddenState
        ? `Đã ẩn danh mục “${category.name}” khỏi website.`
        : `Đã hiển thị lại danh mục “${category.name}” trên website.`,
    );
    await fetchCategories();
  } catch (err) {
    showFeedback(
      extractApiError(err, "Không thể cập nhật trạng thái hiển thị danh mục."),
      true,
    );
  } finally {
    togglingVisibilityId.value = null;
  }
}

function openCreateModal() {
  editingCategoryId.value = null;
  isManualSlug.value = false;
  modalError.value = "";
  formState.value = {
    name: "",
    slug: "",
    description: "",
    display_order: categories.value.length + 1,
    product_scope: "EBOOK",
  };
  isModalOpen.value = true;
}

function openEditModal(category: CourseCategory) {
  editingCategoryId.value = category.id;
  isManualSlug.value = true;
  modalError.value = "";
  formState.value = {
    name: category.name,
    slug: category.slug,
    description: category.description || "",
    display_order: category.display_order ?? 0,
    product_scope: normalizeScope(category.product_scope),
  };
  isModalOpen.value = true;
}

function closeModal() {
  isModalOpen.value = false;
  modalError.value = "";
}

function handleNameInput() {
  if (!editingCategoryId.value && !isManualSlug.value) {
    formState.value.slug = toSlug(formState.value.name);
  }
}

async function handleSubmitCategory() {
  modalError.value = "";
  const trimmedName = formState.value.name.trim();
  const normalizedSlug = toSlug(formState.value.slug || trimmedName);

  if (!trimmedName) {
    modalError.value = "Vui lòng nhập tên danh mục.";
    return;
  }
  if (!normalizedSlug) {
    modalError.value = "Đường dẫn (slug) không hợp lệ.";
    return;
  }

  const payload: CategoryPayload = {
    name: trimmedName,
    slug: normalizedSlug,
    description: formState.value.description?.trim() || "",
    display_order: Number(formState.value.display_order ?? 0),
    product_scope: normalizeScope(formState.value.product_scope),
  };

  isSubmitting.value = true;
  try {
    if (editingCategoryId.value) {
      await courseApi.updateCategory(editingCategoryId.value, payload);
      showFeedback(`Đã cập nhật danh mục “${trimmedName}” thành công.`);
    } else {
      await courseApi.createCategory(payload);
      showFeedback(`Đã tạo danh mục “${trimmedName}” thành công.`);
    }
    closeModal();
    await fetchCategories();
  } catch (err) {
    modalError.value = extractApiError(err, "Không thể lưu danh mục, vui lòng thử lại.");
  } finally {
    isSubmitting.value = false;
  }
}

async function handleDeleteCategory(category: CourseCategory) {
  if ((category.course_count ?? 0) > 0) {
    showFeedback(
      `Danh mục “${category.name}” đang có ${category.course_count} khóa học sử dụng. Hãy chuyển danh mục của các khóa học đó trước khi xóa.`,
      true,
    );
    return;
  }

  const confirmed = window.confirm(
    `Bạn có chắc muốn xóa danh mục “${category.name}” không?`,
  );
  if (!confirmed) return;

  deletingId.value = category.id;
  try {
    await courseApi.deleteCategory(category.id);
    showFeedback(`Đã xóa danh mục “${category.name}”.`);
    await fetchCategories();
  } catch (err) {
    showFeedback(extractApiError(err, "Không thể xóa danh mục."), true);
  } finally {
    deletingId.value = null;
  }
}

async function seedSuggestedCategories() {
  isSeeding.value = true;
  try {
    for (const item of SUGGESTED_CATEGORIES) {
      await courseApi.createCategory(item);
    }
    showFeedback("Đã tạo 4 danh mục gợi ý thành công!");
    await fetchCategories();
  } catch (err) {
    showFeedback(extractApiError(err, "Không thể tạo danh mục gợi ý."), true);
  } finally {
    isSeeding.value = false;
  }
}

onMounted(() => {
  fetchCategories();
});
</script>
