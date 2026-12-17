<script setup lang="ts">
import { computed, ref } from "vue";
import { settingsApi } from "../api/settings.api";
import { buildLegacyPreviewSections } from "../data/landing-content.defaults";
import type {
  BookChapterItem,
  LandingContentConfig,
  PreviewSectionItem,
} from "../types/landing-content.types";
import type { Course } from "@/modules/courses/types/course.types";

type EditorGroupKey =
  | "hero"
  | "painAndCauses"
  | "connectedSpeech"
  | "authorAndFeedback"
  | "roadmapAndAudience"
  | "bookContentAndGifts";

interface EditorGroupItem {
  key: EditorGroupKey;
  orderNumber: string;
  title: string;
  subtitle: string;
}

const EDITOR_GROUPS: readonly EditorGroupItem[] = [
  {
    key: "hero",
    orderNumber: "01",
    title: "Hero bổ sung",
    subtitle: "4 thông số, 2 thẻ quà tặng, 3 điểm nổi bật",
  },
  {
    key: "painAndCauses",
    orderNumber: "02",
    title: "Nỗi đau & 3 Nguyên nhân",
    subtitle: "6 thẻ nỗi đau, 3 nguyên nhân & trích dẫn",
  },
  {
    key: "connectedSpeech",
    orderNumber: "03",
    title: "Demo Tiếng Anh thật",
    subtitle: "Các cụm từ tương tác nối âm / nuốt âm",
  },
  {
    key: "authorAndFeedback",
    orderNumber: "04",
    title: "Tác giả & Phản hồi",
    subtitle: "Tiểu sử Trịnh Nhung & ảnh tin nhắn Messenger",
  },
  {
    key: "roadmapAndAudience",
    orderNumber: "05",
    title: "Lộ trình, Một ngày & Đối tượng",
    subtitle: "3 giai đoạn, Sáng/Chiều/Tối & nhóm người học",
  },
  {
    key: "bookContentAndGifts",
    orderNumber: "06",
    title: "12 Chương, Đọc thử, Quà tặng & CTA",
    subtitle: "Mục lục, Chương 1, 2 quà tặng, Trọn bộ & CTA cuối",
  },
];

const model = defineModel<LandingContentConfig>({ required: true });

const props = withDefaults(
  defineProps<{
    publishedProducts?: Course[];
  }>(),
  {
    publishedProducts: () => [],
  },
);

const emit = defineEmits<{
  notify: [message: string, isError?: boolean];
}>();

const selectedCheckoutProduct = computed(() => {
  const slug = (model.value.checkoutCourseSlug || "").trim();
  if (!slug) return null;
  return props.publishedProducts.find((item) => item.slug === slug) || null;
});

const formatVND = (amount?: number) => {
  if (amount === undefined || amount === null || Number.isNaN(amount)) return "0đ";
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
};

const activeGroup = ref<EditorGroupKey>("hero");
const uploadingFeedbackId = ref<string | null>(null);
const feedbackFileInputRef = ref<HTMLInputElement | null>(null);
const activeUploadFeedbackId = ref<string | null>(null);

const formatTwoDigits = (num: number): string => String(num).padStart(2, "0");

const activeGroupMeta = computed(
  () => EDITOR_GROUPS.find((g) => g.key === activeGroup.value) ?? EDITOR_GROUPS[0],
);

const handleClearCurrentGroup = () => {
  const groupMeta = activeGroupMeta.value;
  const groupLabel = groupMeta
    ? `${groupMeta.orderNumber}. ${groupMeta.title}`
    : activeGroup.value;
  const confirmed = window.confirm(
    `Xóa trắng toàn bộ ô nhập của nhóm “${groupLabel}” để soạn nội dung mới? 5 nhóm còn lại được giữ nguyên (chưa lưu vào hệ thống cho tới khi bạn bấm “Lưu thay đổi”).`,
  );
  if (!confirmed) return;

  switch (activeGroup.value) {
    case "hero":
      model.value.hero = {
        secondaryCtaText: "",
        secondaryCtaHref: "",
        metaPills: [],
        bonusTags: [],
        featureHighlights: [],
      };
      break;
    case "painAndCauses":
      model.value.painAndCauses = {
        painEyebrow: "",
        painTitle: "",
        painCalloutLead: "",
        painCalloutQuote: "",
        painCalloutBody: "",
        painPoints: [],
        causesEyebrow: "",
        causesTitle: "",
        causesDescription: "",
        causes: [],
        quoteText: "",
        quoteSource: "",
      };
      break;
    case "connectedSpeech":
      model.value.connectedSpeech = {
        ...model.value.connectedSpeech,
        eyebrow: "",
        title: "",
        description: "",
        examples: [],
      };
      break;
    case "authorAndFeedback":
      model.value.authorAndFeedback = {
        authorEyebrow: "",
        authorTitle: "",
        authorParagraphs: [],
        authorQuoteText: "",
        authorQuoteSource: "",
        scienceTitle: "",
        scienceDescription: "",
        feedbackEyebrow: "",
        feedbackTitle: "",
        feedbackDescription: "",
        feedbackItems: [],
      };
      break;
    case "roadmapAndAudience":
      model.value.roadmapAndAudience = {
        roadmapEyebrow: "",
        roadmapTitle: "",
        roadmapDescription: "",
        roadmapStages: [],
        curveBadgeLabel: "",
        curveHeading: "",
        curveDescription: "",
        curveTakeaway: "",
        routineEyebrow: "",
        routineTitle: "",
        routineDescription: "",
        routineSlots: [],
        fiveMinutesLead: "",
        fiveMinutesBody: "",
        audienceEyebrow: "",
        audienceTitle: "",
        audienceGroups: [],
        notSuitableTitle: "",
        notSuitableReasons: [],
      };
      break;
    case "bookContentAndGifts":
      model.value.bookContentAndGifts = {
        ...model.value.bookContentAndGifts,
        chaptersEyebrow: "",
        chaptersTitle: "",
        chaptersDescription: "",
        chapters: [],
        previewTitle: "",
        previewDescription: "",
        previewIntroParagraphs: [],
        previewHighlightsTitle: "",
        previewHighlightsList: [],
        previewSection11Title: "",
        previewSection11Lead: "",
        previewSection11ListIntro: "",
        previewSection11Bullets: [],
        previewSection11ClosingParagraphs: [],
        previewGoalHeading: "",
        previewGoalIntro: "",
        previewGoalBullets: [],
        previewSection12Title: "",
        previewSection12Body: "",
        previewSections: [],
        previewFooterCtaText: "",
        gifts: [],
        bundleIncludedItems: [],
        bundleDisplayPrice: "",
        bundleDailyBreakdownNote: "",
        bundleCtaText: "",
        bundleCtaHref: "",
      };
      model.value.communityAndFinalCta = {
        communityPerks: [],
        finalCtaTitle: "",
        finalCtaDescription: "",
        finalCtaQuoteText: "",
        finalCtaAuthorName: "",
      };
      break;
  }

  emit(
    "notify",
    `Đã xóa trắng nhóm “${groupLabel}” để bạn nhập mới. Bấm “Lưu thay đổi” để áp dụng hoặc F5 để hoàn tác.`,
  );
};

// --- 1. Hero helpers ---
const addHeroMetaPill = () => {
  model.value.hero.metaPills.push("");
};
const removeHeroMetaPill = (index: number) => {
  model.value.hero.metaPills.splice(index, 1);
};
const addHeroBonusTag = () => {
  const nextNum = model.value.hero.bonusTags.length + 1;
  model.value.hero.bonusTags.push({
    id: `hero-gift-${Date.now()}`,
    label: `+ QUÀ ${nextNum}`,
    title: "",
  });
};
const removeHeroBonusTag = (index: number) => {
  model.value.hero.bonusTags.splice(index, 1);
};
const addHeroHighlight = () => {
  model.value.hero.featureHighlights.push({
    id: `hero-highlight-${Date.now()}`,
    title: "",
    description: "",
  });
};
const removeHeroHighlight = (index: number) => {
  model.value.hero.featureHighlights.splice(index, 1);
};

// --- 2. Pain & Causes helpers ---
const addPainPoint = () => {
  const nextIndex = model.value.painAndCauses.painPoints.length + 1;
  model.value.painAndCauses.painPoints.push({
    id: `pain-${Date.now()}`,
    orderLabel: formatTwoDigits(nextIndex),
    description: "",
  });
};
const removePainPoint = (index: number) => {
  model.value.painAndCauses.painPoints.splice(index, 1);
  model.value.painAndCauses.painPoints.forEach((item, idx) => {
    item.orderLabel = formatTwoDigits(idx + 1);
  });
};
const addRootCause = () => {
  const nextIndex = model.value.painAndCauses.causes.length + 1;
  model.value.painAndCauses.causes.push({
    id: `cause-${Date.now()}`,
    badgeLabel: `NGUYÊN NHÂN ${nextIndex}`,
    title: "",
    problem: "",
    solution: "",
  });
};
const removeRootCause = (index: number) => {
  model.value.painAndCauses.causes.splice(index, 1);
};

// --- 3. Connected Speech helpers ---
const addConnectedSpeechExample = () => {
  model.value.connectedSpeech.examples.push({
    id: `demo-${Date.now()}`,
    chipLabel: "",
    textbookForm: "",
    nativeSpokenForm: "",
    explanation: "",
  });
};
const removeConnectedSpeechExample = (index: number) => {
  model.value.connectedSpeech.examples.splice(index, 1);
};

// --- 4. Author & Feedback helpers ---
const addAuthorParagraph = () => {
  model.value.authorAndFeedback.authorParagraphs.push("");
};
const removeAuthorParagraph = (index: number) => {
  model.value.authorAndFeedback.authorParagraphs.splice(index, 1);
};
const addFeedbackItem = () => {
  model.value.authorAndFeedback.feedbackItems.push({
    id: `feedback-${Date.now()}`,
    imageUrl: "",
    alt: "",
  });
};
const removeFeedbackItem = (index: number) => {
  model.value.authorAndFeedback.feedbackItems.splice(index, 1);
};
const triggerFeedbackUpload = (feedbackId: string) => {
  activeUploadFeedbackId.value = feedbackId;
  feedbackFileInputRef.value?.click();
};
const onFeedbackFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  const targetId = activeUploadFeedbackId.value;
  if (!file || !targetId) return;

  const targetItem = model.value.authorAndFeedback.feedbackItems.find(
    (item) => item.id === targetId,
  );
  if (!targetItem) return;

  try {
    uploadingFeedbackId.value = targetId;
    const uploadedUrl = await settingsApi.uploadImage(file);
    if (uploadedUrl) {
      targetItem.imageUrl = uploadedUrl;
      emit("notify", "Tải ảnh phản hồi người đọc lên thành công!");
    }
  } catch {
    emit(
      "notify",
      "Không thể tải ảnh lên. Vui lòng kiểm tra định dạng hoặc dung lượng.",
      true,
    );
  } finally {
    uploadingFeedbackId.value = null;
    activeUploadFeedbackId.value = null;
    input.value = "";
  }
};

// --- 5. Roadmap, Routine & Audience helpers ---
const addRoadmapStage = () => {
  const nextStep = model.value.roadmapAndAudience.roadmapStages.length + 1;
  model.value.roadmapAndAudience.roadmapStages.push({
    id: `roadmap-stage-${Date.now()}`,
    stepNumber: nextStep,
    title: "",
    description: "",
    isHighlighted: false,
  });
};
const removeRoadmapStage = (index: number) => {
  model.value.roadmapAndAudience.roadmapStages.splice(index, 1);
  model.value.roadmapAndAudience.roadmapStages.forEach((stage, idx) => {
    stage.stepNumber = idx + 1;
  });
};
const addRoutineSlot = () => {
  model.value.roadmapAndAudience.routineSlots.push({
    id: `slot-${Date.now()}`,
    periodTitle: `Khung giờ ${model.value.roadmapAndAudience.routineSlots.length + 1}`,
    activities: [""],
  });
};
const removeRoutineSlot = (slotIndex: number) => {
  model.value.roadmapAndAudience.routineSlots.splice(slotIndex, 1);
};
const addRoutineActivity = (slotIndex: number) => {
  model.value.roadmapAndAudience.routineSlots[slotIndex]?.activities.push("");
};
const removeRoutineActivity = (slotIndex: number, activityIndex: number) => {
  model.value.roadmapAndAudience.routineSlots[slotIndex]?.activities.splice(
    activityIndex,
    1,
  );
};
const addAudienceGroup = () => {
  model.value.roadmapAndAudience.audienceGroups.push({
    id: `audience-${Date.now()}`,
    title: "",
    description: "",
  });
};
const removeAudienceGroup = (index: number) => {
  model.value.roadmapAndAudience.audienceGroups.splice(index, 1);
};
const addNotSuitableReason = () => {
  model.value.roadmapAndAudience.notSuitableReasons.push("");
};
const removeNotSuitableReason = (index: number) => {
  model.value.roadmapAndAudience.notSuitableReasons.splice(index, 1);
};

// --- 6. Chapters, Preview (Cha -> Con), Gifts, Bundle & Community/CTA helpers ---
const addChapter = () => {
  const nextNum = model.value.bookContentAndGifts.chapters.length + 1;
  model.value.bookContentAndGifts.chapters.push({
    id: `chapter-${Date.now()}`,
    chapterNumber: formatTwoDigits(nextNum),
    title: "",
    summary: "",
    subItems: [],
  });
};
const removeChapter = (index: number) => {
  model.value.bookContentAndGifts.chapters.splice(index, 1);
  model.value.bookContentAndGifts.chapters.forEach((chapter, idx) => {
    chapter.chapterNumber = formatTwoDigits(idx + 1);
  });
};
const addChapterSubItem = (chapter: BookChapterItem) => {
  if (!Array.isArray(chapter.subItems)) {
    chapter.subItems = [];
  }
  chapter.subItems.push("");
};
const removeChapterSubItem = (chapter: BookChapterItem, subIndex: number) => {
  chapter.subItems?.splice(subIndex, 1);
};

const previewSectionsList = computed<PreviewSectionItem[]>(() => {
  if (!Array.isArray(model.value.bookContentAndGifts.previewSections)) {
    model.value.bookContentAndGifts.previewSections = buildLegacyPreviewSections(
      model.value.bookContentAndGifts,
    );
  }
  return model.value.bookContentAndGifts.previewSections;
});

const addPreviewSection = () => {
  const list = previewSectionsList.value;
  const nextIndex = list.length + 1;
  list.push({
    id: `preview-sec-${Date.now()}`,
    title: `1.${nextIndex} `,
    lead: "",
    listIntro: "",
    bullets: [],
    closingParagraphs: [],
    calloutHeading: "",
    calloutIntro: "",
    calloutBullets: [],
    isCollapsible: false,
    expandLabel: `Đọc tiếp mục 1.${nextIndex}`,
  });
};
const removePreviewSection = (index: number) => {
  previewSectionsList.value.splice(index, 1);
};
const movePreviewSection = (index: number, direction: -1 | 1) => {
  const list = previewSectionsList.value;
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= list.length) return;
  const current = list[index];
  const target = list[targetIndex];
  if (!current || !target) return;
  list[index] = target;
  list[targetIndex] = current;
};
const addBonusGift = () => {
  const nextNum = model.value.bookContentAndGifts.gifts.length + 1;
  model.value.bookContentAndGifts.gifts.push({
    id: `bonus-gift-${Date.now()}`,
    badgeLabel: `QUÀ TẶNG ${nextNum}`,
    title: "",
    description: "",
  });
};
const removeBonusGift = (index: number) => {
  model.value.bookContentAndGifts.gifts.splice(index, 1);
};
const addBundleItem = () => {
  model.value.bookContentAndGifts.bundleIncludedItems.push("");
};
const removeBundleItem = (index: number) => {
  model.value.bookContentAndGifts.bundleIncludedItems.splice(index, 1);
};
const addCommunityPerk = () => {
  model.value.communityAndFinalCta.communityPerks.push("");
};
const removeCommunityPerk = (index: number) => {
  model.value.communityAndFinalCta.communityPerks.splice(index, 1);
};
const addListItem = (list: string[]) => {
  list.push("");
};
const removeListItem = (list: string[], index: number) => {
  list.splice(index, 1);
};
</script>

<template>
  <div class="space-y-4">
    <!-- Cấu hình đồng bộ sản phẩm thanh toán & bộ lọc danh sách trên Trang chủ -->
    <div class="bg-[#FFFEFA] border border-[#E5E0D7] rounded-[14px] p-4 sm:p-5 space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D7] pb-3">
        <div>
          <h2 class="text-[15px] font-bold text-[#1D2A2E]">
            Liên kết Ebook / Khóa học cho Trang chủ &amp; Banner
          </h2>
          <p class="text-[12px] text-[#7A878D] mt-0.5">
            Đồng bộ 3 nút “Nhận ebook + quà tặng” chuyển thẳng sang trang Checkout và cấu hình bộ lọc mặc định khối Danh sách.
          </p>
        </div>
        <span
          v-if="selectedCheckoutProduct"
          class="inline-flex items-center gap-1.5 rounded-full bg-[#E4F3EA] px-3 py-1 text-[12px] font-bold text-[#155C35]"
        >
          Đang gắn: {{ selectedCheckoutProduct.productType === "EBOOK" ? "Ebook" : "Khóa học" }} · {{ formatVND(selectedCheckoutProduct.price) }}
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label class="block text-[12.5px] font-bold text-[#1D2A2E] mb-1.5">
            1. Sản phẩm thanh toán trực tiếp cho Banner &amp; Landing
          </label>
          <select
            v-model="model.checkoutCourseSlug"
            class="w-full h-11 px-3 rounded-[9px] border border-[#D8D2C7] bg-white text-[13.5px] text-[#1D2A2E] focus:outline-none focus:border-[#0B6E6E]"
          >
            <option value="">-- Tự động chọn Ebook đầu tiên đang bán --</option>
            <option
              v-for="item in props.publishedProducts"
              :key="item.id"
              :value="item.slug"
            >
              [{{ item.productType === "EBOOK" ? "Ebook" : "Khóa học" }}] {{ item.title || item.name }} — {{ formatVND(item.price) }}
            </option>
          </select>
          <p class="mt-1.5 text-[12px] text-[#4C5A60]">
            Đường dẫn Checkout đích:
            <code class="px-1.5 py-0.5 rounded bg-[#FAF7F2] border border-[#E5E0D7] text-[#0B6E6E] font-mono">
              /checkout/{{ model.checkoutCourseSlug || selectedCheckoutProduct?.slug || "<slug-san-pham>" }}
            </code>
          </p>
        </div>

        <div>
          <label class="block text-[12.5px] font-bold text-[#1D2A2E] mb-1.5">
            2. Bộ lọc mặc định khối “Chọn Ebook &amp; Khóa học phù hợp với bạn”
          </label>
          <select
            v-model="model.catalogDefaultFilter"
            class="w-full h-11 px-3 rounded-[9px] border border-[#D8D2C7] bg-white text-[13.5px] text-[#1D2A2E] focus:outline-none focus:border-[#0B6E6E]"
          >
            <option value="EBOOK">Ưu tiên Ebook (lọc sẵn Ebook, vẫn bấm xem Khóa học được)</option>
            <option value="ALL">Tất cả (Ebook hiển thị trước, Khóa học sau)</option>
            <option value="COURSE">Chỉ Khóa học</option>
          </select>
          <p class="mt-1.5 text-[12px] text-[#4C5A60]">
            Đồng bộ trực tiếp với thanh lọc <strong>Tất cả | Ebook | Khóa học</strong> ở khối danh sách trang chủ.
          </p>
        </div>
      </div>
    </div>

  <div class="grid grid-cols-1 xl:grid-cols-[310px_1fr] gap-[18px] items-start">
    <!-- Hidden file input for Reader Feedback screenshots -->
    <input
      ref="feedbackFileInputRef"
      type="file"
      accept="image/*"
      class="hidden"
      @change="onFeedbackFileChange"
    />

    <!-- Cột trái: Danh sách 6 nhóm nội dung theo thứ tự trang chủ -->
    <div class="bg-[#FFFEFA] border border-[#E5E0D7] rounded-[14px] p-4 space-y-2">
      <div class="px-1 pb-2 border-b border-[#E5E0D7] flex items-center justify-between gap-2">
        <div>
          <h2 class="text-[14.5px] font-bold text-[#1D2A2E]">
            Nhóm nội dung Landing
          </h2>
          <p class="text-[11.5px] text-[#7A878D]">
            Chọn mục để thêm, sửa hoặc xóa
          </p>
        </div>
        <button
          type="button"
          class="text-[11.5px] font-semibold text-[#B83232] hover:underline cursor-pointer shrink-0"
          :title="`Xóa trắng toàn bộ ô nhập của riêng nhóm đang mở (${activeGroupMeta?.orderNumber}. ${activeGroupMeta?.title}) để soạn mới`"
          @click="handleClearCurrentGroup"
        >
          Xóa trắng nhóm
        </button>
      </div>

      <button
        v-for="group in EDITOR_GROUPS"
        :key="group.key"
        type="button"
        :class="[
          'w-full text-left flex items-start gap-3 p-3 rounded-[10px] border transition-colors cursor-pointer',
          activeGroup === group.key
            ? 'bg-[#E3F1EF] border-[#9FC9C2] text-[#085454]'
            : 'bg-[#FFFEFA] border-[#E5E0D7] hover:bg-[#FAF7F2] text-[#1D2A2E]',
        ]"
        @click="activeGroup = group.key"
      >
        <span
          :class="[
            'w-7 h-7 rounded-[7px] font-bold text-[12px] grid place-items-center shrink-0',
            activeGroup === group.key
              ? 'bg-[#0B6E6E] text-white'
              : 'bg-[#F4F1EB] text-[#4C5A60]',
          ]"
        >
          {{ group.orderNumber }}
        </span>
        <span class="min-w-0">
          <span class="block text-[13px] font-bold leading-snug">
            {{ group.title }}
          </span>
          <span class="block text-[11.5px] text-[#4C5A60] mt-0.5 leading-snug">
            {{ group.subtitle }}
          </span>
        </span>
      </button>
    </div>

    <!-- Cột phải: Trình chỉnh sửa chi tiết -->
    <div class="bg-[#FFFEFA] border border-[#E5E0D7] rounded-[14px] p-5 space-y-6">
      <!-- ==================== GROUP 1: HERO BỔ SUNG ==================== -->
      <template v-if="activeGroup === 'hero'">
        <div class="border-b border-[#E5E0D7] pb-3">
          <h3 class="text-[16px] font-bold text-[#1D2A2E]">
            01. Nội dung bổ sung cho khối Hero
          </h3>
          <p class="text-[12.5px] text-[#7A878D] mt-0.5">
            Tiêu đề, mô tả, ảnh bìa và nút CTA chính được chỉnh ở Tab 1 › Banner Hero chính. Tại đây quản lý nút phụ, thông số nhanh, thẻ quà tặng nổi và 3 điểm nổi bật.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-[12px] font-semibold text-[#1D2A2E] mb-1.5">
              Chữ nút phụ
            </label>
            <input
              v-model="model.hero.secondaryCtaText"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
            />
          </div>
          <div>
            <label class="block text-[12px] font-semibold text-[#1D2A2E] mb-1.5">
              Link nút phụ
            </label>
            <input
              v-model="model.hero.secondaryCtaHref"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
            />
          </div>
        </div>

        <!-- 4 Thông số nhanh -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold text-[#1D2A2E]">
              Nhãn thông số nhanh ({{ model.hero.metaPills.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addHeroMetaPill"
            >
              + Thêm nhãn
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div
              v-for="(_, index) in model.hero.metaPills"
              :key="`pill-${index}`"
              class="flex items-center gap-2"
            >
              <input
                v-model="model.hero.metaPills[index]"
                type="text"
                placeholder="VD: 12 chương · 171 trang"
                class="flex-1 px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
              />
              <button
                type="button"
                class="px-2.5 py-2 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                @click="removeHeroMetaPill(index)"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>

        <!-- Thẻ quà tặng nổi dưới ảnh bìa -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold text-[#1D2A2E]">
              Thẻ quà tặng nổi dưới ảnh Hero ({{ model.hero.bonusTags.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addHeroBonusTag"
            >
              + Thêm quà tặng nổi
            </button>
          </div>
          <div class="space-y-2.5">
            <div
              v-for="(giftTag, index) in model.hero.bonusTags"
              :key="giftTag.id"
              class="grid grid-cols-1 sm:grid-cols-[130px_1fr_auto] gap-2.5 p-3 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] items-center"
            >
              <input
                v-model="giftTag.label"
                type="text"
                placeholder="+ QUÀ 1"
                class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold focus:outline-none focus:border-[#0B6E6E]"
              />
              <input
                v-model="giftTag.title"
                type="text"
                placeholder="Tên quà tặng..."
                class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
              />
              <button
                type="button"
                class="px-2.5 py-2 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                @click="removeHeroBonusTag(index)"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>

        <!-- 3 Điểm nổi bật dưới Hero -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold text-[#1D2A2E]">
              Thẻ điểm nổi bật dưới Hero ({{ model.hero.featureHighlights.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addHeroHighlight"
            >
              + Thêm điểm nổi bật
            </button>
          </div>
          <div class="space-y-3">
            <div
              v-for="(highlight, index) in model.hero.featureHighlights"
              :key="highlight.id"
              class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2"
            >
              <div class="flex items-center justify-between gap-2">
                <input
                  v-model="highlight.title"
                  type="text"
                  placeholder="Tiêu đề điểm nổi bật"
                  class="flex-1 px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold focus:outline-none focus:border-[#0B6E6E]"
                />
                <button
                  type="button"
                  class="px-2.5 py-1.5 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                  @click="removeHeroHighlight(index)"
                >
                  Xóa
                </button>
              </div>
              <textarea
                v-model="highlight.description"
                rows="2"
                placeholder="Mô tả ngắn..."
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
              />
            </div>
          </div>
        </div>
      </template>

      <!-- ==================== GROUP 2: NỖI ĐAU & 3 NGUYÊN NHÂN ==================== -->
      <template v-else-if="activeGroup === 'painAndCauses'">
        <div class="border-b border-[#E5E0D7] pb-3">
          <h3 class="text-[16px] font-bold text-[#1D2A2E]">
            02. Nỗi đau người học &amp; 3 Nguyên nhân gốc rễ
          </h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Nhãn mục Nỗi đau</label>
            <input
              v-model="model.painAndCauses.painEyebrow"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
            />
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Tiêu đề mục Nỗi đau</label>
            <input
              v-model="model.painAndCauses.painTitle"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
            />
          </div>
        </div>

        <!-- Danh sách thẻ nỗi đau -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Danh sách nỗi đau ({{ model.painAndCauses.painPoints.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addPainPoint"
            >
              + Thêm nỗi đau
            </button>
          </div>
          <div class="space-y-2.5">
            <div
              v-for="(pain, index) in model.painAndCauses.painPoints"
              :key="pain.id"
              class="flex items-start gap-2.5 p-3 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2]"
            >
              <span class="px-2 py-1 rounded bg-[#FDF0E6] text-[#B4531A] text-[12px] font-bold shrink-0">
                {{ pain.orderLabel }}
              </span>
              <textarea
                v-model="pain.description"
                rows="2"
                class="flex-1 px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] focus:outline-none focus:border-[#0B6E6E]"
              />
              <button
                type="button"
                class="px-2.5 py-1.5 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                @click="removePainPoint(index)"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>

        <!-- Callout phản ứng cảm xúc -->
        <div class="p-4 rounded-[12px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-3">
          <p class="text-[13px] font-bold text-[#1D2A2E]">Khung nhấn mạnh cuối khối Nỗi đau</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11.5px] font-semibold mb-1">Câu dẫn</label>
              <input
                v-model="model.painAndCauses.painCalloutLead"
                type="text"
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[11.5px] font-semibold mb-1">Câu trích dẫn in nghiêng</label>
              <input
                v-model="model.painAndCauses.painCalloutQuote"
                type="text"
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
          <div>
            <label class="block text-[11.5px] font-semibold mb-1">Nội dung giải thích</label>
            <textarea
              v-model="model.painAndCauses.painCalloutBody"
              rows="2"
              class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>

        <!-- 3 Nguyên nhân -->
        <div class="pt-3 border-t border-[#E5E0D7] space-y-3.5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-[12px] font-semibold mb-1.5">Nhãn mục Nguyên nhân</label>
              <input
                v-model="model.painAndCauses.causesEyebrow"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[12px] font-semibold mb-1.5">Tiêu đề mục Nguyên nhân</label>
              <input
                v-model="model.painAndCauses.causesTitle"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Mô tả mở đầu</label>
            <textarea
              v-model="model.painAndCauses.causesDescription"
              rows="2"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>

          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Danh sách nguyên nhân ({{ model.painAndCauses.causes.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addRootCause"
            >
              + Thêm nguyên nhân
            </button>
          </div>
          <div class="space-y-3">
            <div
              v-for="(cause, index) in model.painAndCauses.causes"
              :key="cause.id"
              class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2.5"
            >
              <div class="grid grid-cols-1 sm:grid-cols-[160px_1fr_auto] gap-2.5 items-center">
                <input
                  v-model="cause.badgeLabel"
                  type="text"
                  placeholder="NGUYÊN NHÂN 1"
                  class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px] font-bold"
                />
                <input
                  v-model="cause.title"
                  type="text"
                  placeholder="Tiêu đề nguyên nhân"
                  class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
                />
                <button
                  type="button"
                  class="px-2.5 py-1.5 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                  @click="removeRootCause(index)"
                >
                  Xóa
                </button>
              </div>
              <textarea
                v-model="cause.problem"
                rows="2"
                placeholder="Mô tả vấn đề..."
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
              <textarea
                v-model="cause.solution"
                rows="2"
                placeholder="→ Giải pháp trong sách..."
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] text-[#085454]"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
            <div>
              <label class="block text-[12px] font-semibold mb-1.5">Trích dẫn nổi bật</label>
              <textarea
                v-model="model.painAndCauses.quoteText"
                rows="2"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[12px] font-semibold mb-1.5">Nguồn trích dẫn</label>
              <input
                v-model="model.painAndCauses.quoteSource"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
        </div>
      </template>

      <!-- ==================== GROUP 3: DEMO TIẾNG ANH THẬT ==================== -->
      <template v-else-if="activeGroup === 'connectedSpeech'">
        <div class="border-b border-[#E5E0D7] pb-3">
          <h3 class="text-[16px] font-bold text-[#1D2A2E]">
            03. Demo tương tác Tiếng Anh thật (Connected Speech)
          </h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Nhãn phụ</label>
            <input
              v-model="model.connectedSpeech.eyebrow"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Tiêu đề khối</label>
            <input
              v-model="model.connectedSpeech.title"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>
        <div>
          <label class="block text-[12px] font-semibold mb-1.5">Mô tả ngắn</label>
          <textarea
            v-model="model.connectedSpeech.description"
            rows="2"
            class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
          />
        </div>

        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Các cụm từ tương tác ({{ model.connectedSpeech.examples.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addConnectedSpeechExample"
            >
              + Thêm cụm từ
            </button>
          </div>
          <div class="space-y-3">
            <div
              v-for="(example, index) in model.connectedSpeech.examples"
              :key="example.id"
              class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2.5"
            >
              <div class="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-2.5 items-center">
                <input
                  v-model="example.chipLabel"
                  type="text"
                  placeholder="Nút bấm (VD: next day)"
                  class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
                />
                <input
                  v-model="example.textbookForm"
                  type="text"
                  placeholder="Sách giáo khoa"
                  class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
                />
                <input
                  v-model="example.nativeSpokenForm"
                  type="text"
                  placeholder="Người bản xứ nói"
                  class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold text-[#085454]"
                />
                <button
                  type="button"
                  class="px-2.5 py-1.5 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                  @click="removeConnectedSpeechExample(index)"
                >
                  Xóa
                </button>
              </div>
              <textarea
                v-model="example.explanation"
                rows="2"
                placeholder="Giải thích hiện tượng nối âm / nuốt âm..."
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
        </div>
      </template>

      <!-- ==================== GROUP 4: TÁC GIẢ & PHẢN HỒI ==================== -->
      <template v-else-if="activeGroup === 'authorAndFeedback'">
        <div class="border-b border-[#E5E0D7] pb-3">
          <h3 class="text-[16px] font-bold text-[#1D2A2E]">
            04. Câu chuyện tác giả &amp; Phản hồi người đọc
          </h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Nhãn mục Tác giả</label>
            <input
              v-model="model.authorAndFeedback.authorEyebrow"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Tiêu đề Tác giả</label>
            <input
              v-model="model.authorAndFeedback.authorTitle"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>

        <!-- Các đoạn tiểu sử -->
        <div class="space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Các đoạn văn câu chuyện tác giả ({{ model.authorAndFeedback.authorParagraphs.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addAuthorParagraph"
            >
              + Thêm đoạn văn
            </button>
          </div>
          <div
            v-for="(_, index) in model.authorAndFeedback.authorParagraphs"
            :key="`author-p-${index}`"
            class="flex items-start gap-2"
          >
            <textarea
              v-model="model.authorAndFeedback.authorParagraphs[index]"
              rows="2"
              class="flex-1 px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <button
              type="button"
              class="px-2.5 py-2 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
              @click="removeAuthorParagraph(index)"
            >
              Xóa
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Trích dẫn tác giả</label>
            <textarea
              v-model="model.authorAndFeedback.authorQuoteText"
              rows="3"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <div class="space-y-2.5">
            <div>
              <label class="block text-[12px] font-semibold mb-1">Nguồn trích dẫn</label>
              <input
                v-model="model.authorAndFeedback.authorQuoteSource"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[12px] font-semibold mb-1">Tiêu đề khung khoa học</label>
              <input
                v-model="model.authorAndFeedback.scienceTitle"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
        </div>
        <div>
          <label class="block text-[12px] font-semibold mb-1.5">Mô tả khoa học học tập</label>
          <textarea
            v-model="model.authorAndFeedback.scienceDescription"
            rows="2"
            class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
          />
        </div>

        <!-- Phản hồi người đọc (Ảnh Messenger) -->
        <div class="pt-4 border-t border-[#E5E0D7] space-y-3.5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-[12px] font-semibold mb-1.5">Nhãn Phản hồi</label>
              <input
                v-model="model.authorAndFeedback.feedbackEyebrow"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[12px] font-semibold mb-1.5">Tiêu đề Phản hồi</label>
              <input
                v-model="model.authorAndFeedback.feedbackTitle"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1.5">Mô tả Phản hồi</label>
            <input
              v-model="model.authorAndFeedback.feedbackDescription"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>

          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Ảnh chụp tin nhắn phản hồi ({{ model.authorAndFeedback.feedbackItems.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addFeedbackItem"
            >
              + Thêm ảnh phản hồi
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div
              v-for="(feedback, index) in model.authorAndFeedback.feedbackItems"
              :key="feedback.id"
              class="p-3.5 rounded-[12px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2.5"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-[12px] font-bold text-[#085454]">
                  Ảnh phản hồi #{{ index + 1 }}
                </span>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    :disabled="uploadingFeedbackId === feedback.id"
                    class="px-2.5 py-1 rounded-[7px] bg-[#E3F1EF] text-[#0B6E6E] text-[11.5px] font-semibold cursor-pointer"
                    @click="triggerFeedbackUpload(feedback.id)"
                  >
                    {{ uploadingFeedbackId === feedback.id ? "Đang tải..." : "Tải ảnh lên" }}
                  </button>
                  <button
                    type="button"
                    class="px-2 py-1 rounded-[7px] text-[11.5px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                    @click="removeFeedbackItem(index)"
                  >
                    Xóa
                  </button>
                </div>
              </div>

              <div
                v-if="feedback.imageUrl"
                class="relative rounded-[8px] overflow-hidden border border-[#D8D2C7] bg-white max-h-40"
              >
                <img
                  :src="feedback.imageUrl"
                  :alt="feedback.alt"
                  class="w-full h-36 object-contain bg-white"
                />
              </div>
              <p v-else class="text-[11.5px] text-[#7A878D] italic">
                Đang dùng ảnh mặc định đi kèm bộ landing (bấm “Tải ảnh lên” để thay ảnh mới).
              </p>

              <textarea
                v-model="feedback.alt"
                rows="2"
                placeholder="Mô tả ảnh (alt text)..."
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
              />
            </div>
          </div>
        </div>
      </template>

      <!-- ==================== GROUP 5: LỘ TRÌNH, MỘT NGÀY & ĐỐI TƯỢNG ==================== -->
      <template v-else-if="activeGroup === 'roadmapAndAudience'">
        <div class="border-b border-[#E5E0D7] pb-3">
          <h3 class="text-[16px] font-bold text-[#1D2A2E]">
            05. Lộ trình 3 giai đoạn, Một ngày tiếng Anh &amp; Đối tượng
          </h3>
        </div>

        <!-- Lộ trình -->
        <div class="space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-[12px] font-semibold mb-1">Nhãn Lộ trình</label>
              <input
                v-model="model.roadmapAndAudience.roadmapEyebrow"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[12px] font-semibold mb-1">Tiêu đề Lộ trình</label>
              <input
                v-model="model.roadmapAndAudience.roadmapTitle"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
          <textarea
            v-model="model.roadmapAndAudience.roadmapDescription"
            rows="2"
            placeholder="Mô tả lộ trình..."
            class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
          />

          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Các giai đoạn lộ trình ({{ model.roadmapAndAudience.roadmapStages.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addRoadmapStage"
            >
              + Thêm giai đoạn
            </button>
          </div>
          <div
            v-for="(stage, index) in model.roadmapAndAudience.roadmapStages"
            :key="stage.id"
            class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2"
          >
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-full bg-[#0B6E6E] text-white text-[12px] font-bold grid place-items-center shrink-0">
                {{ stage.stepNumber }}
              </span>
              <input
                v-model="stage.title"
                type="text"
                placeholder="Tiêu đề giai đoạn"
                class="flex-1 px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
              />
              <button
                type="button"
                class="px-2.5 py-1.5 rounded-[8px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                @click="removeRoadmapStage(index)"
              >
                Xóa
              </button>
            </div>
            <textarea
              v-model="stage.description"
              rows="2"
              class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>

          <!-- Đường cong học tập -->
          <div class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2.5">
            <p class="text-[13px] font-bold">Khối Đường cong học tập</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <input
                v-model="model.roadmapAndAudience.curveHeading"
                type="text"
                placeholder="Tiêu đề (VD: Chậm lúc đầu là bình thường)"
                class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
              />
              <input
                v-model="model.roadmapAndAudience.curveBadgeLabel"
                type="text"
                placeholder="Nhãn trên biểu đồ"
                class="px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <textarea
              v-model="model.roadmapAndAudience.curveDescription"
              rows="2"
              class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <input
              v-model="model.roadmapAndAudience.curveTakeaway"
              type="text"
              placeholder="Câu kết nhấn mạnh"
              class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold text-[#085454]"
            />
          </div>
        </div>

        <!-- Một ngày tiếng Anh -->
        <div class="pt-4 border-t border-[#E5E0D7] space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              v-model="model.roadmapAndAudience.routineEyebrow"
              type="text"
              placeholder="Nhãn Một ngày"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <input
              v-model="model.roadmapAndAudience.routineTitle"
              type="text"
              placeholder="Tiêu đề Một ngày"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <textarea
            v-model="model.roadmapAndAudience.routineDescription"
            rows="2"
            class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
          />

          <div class="flex items-center justify-between pt-1">
            <label class="text-[13px] font-bold text-[#1D2A2E]">
              Các khung giờ trong ngày ({{ model.roadmapAndAudience.routineSlots.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addRoutineSlot"
            >
              + Thêm khung giờ
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div
              v-for="(slot, slotIndex) in model.roadmapAndAudience.routineSlots"
              :key="slot.id"
              class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2"
            >
              <div class="flex items-center gap-1.5">
                <input
                  v-model="slot.periodTitle"
                  type="text"
                  placeholder="VD: Buổi sáng"
                  class="flex-1 min-w-0 px-2.5 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-bold text-[#085454]"
                />
                <button
                  type="button"
                  class="px-2 py-1 rounded-[7px] text-[11.5px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer shrink-0"
                  title="Xóa khung giờ này"
                  @click="removeRoutineSlot(slotIndex)"
                >
                  Xóa
                </button>
              </div>
              <div
                v-for="(_, actIndex) in slot.activities"
                :key="`act-${slot.id}-${actIndex}`"
                class="flex items-center gap-1.5"
              >
                <input
                  v-model="slot.activities[actIndex]"
                  type="text"
                  class="flex-1 px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12px]"
                />
                <button
                  type="button"
                  class="px-1.5 py-1 text-[11px] font-bold text-[#B83232] cursor-pointer"
                  @click="removeRoutineActivity(slotIndex, actIndex)"
                >
                  ×
                </button>
              </div>
              <button
                type="button"
                class="text-[11.5px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer"
                @click="addRoutineActivity(slotIndex)"
              >
                + Thêm hoạt động
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2.5">
            <input
              v-model="model.roadmapAndAudience.fiveMinutesLead"
              type="text"
              placeholder="Chỉ có 5 phút?"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px] font-bold"
            />
            <input
              v-model="model.roadmapAndAudience.fiveMinutesBody"
              type="text"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>

        <!-- Dành cho ai -->
        <div class="pt-4 border-t border-[#E5E0D7] space-y-3">
          <div class="flex items-center justify-between">
            <label class="text-[13px] font-bold">
              Nhóm đối tượng phù hợp ({{ model.roadmapAndAudience.audienceGroups.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addAudienceGroup"
            >
              + Thêm đối tượng
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              v-model="model.roadmapAndAudience.audienceEyebrow"
              type="text"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <input
              v-model="model.roadmapAndAudience.audienceTitle"
              type="text"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <div class="space-y-2.5">
            <div
              v-for="(group, index) in model.roadmapAndAudience.audienceGroups"
              :key="group.id"
              class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2"
            >
              <div class="flex items-center justify-between gap-2">
                <input
                  v-model="group.title"
                  type="text"
                  class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-bold"
                />
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-[7px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                  @click="removeAudienceGroup(index)"
                >
                  Xóa
                </button>
              </div>
              <textarea
                v-model="group.description"
                rows="2"
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>

          <!-- Chưa phù hợp nếu -->
          <div class="p-3.5 rounded-[10px] border border-dashed border-[#C9B896] bg-[#FAF7F2] space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <input
                v-model="model.roadmapAndAudience.notSuitableTitle"
                type="text"
                class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-bold"
              />
              <button
                type="button"
                class="px-2.5 py-1.5 rounded-[8px] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
                @click="addNotSuitableReason"
              >
                + Thêm lý do
              </button>
            </div>
            <div
              v-for="(_, index) in model.roadmapAndAudience.notSuitableReasons"
              :key="`ns-${index}`"
              class="flex items-center gap-2"
            >
              <input
                v-model="model.roadmapAndAudience.notSuitableReasons[index]"
                type="text"
                class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
              <button
                type="button"
                class="px-2 py-1 text-[12px] font-semibold text-[#B83232] cursor-pointer"
                @click="removeNotSuitableReason(index)"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- ==================== GROUP 6: 12 CHƯƠNG, ĐỌC THỬ, QUÀ TẶNG & CTA ==================== -->
      <template v-else-if="activeGroup === 'bookContentAndGifts'">
        <div class="border-b border-[#E5E0D7] pb-3">
          <h3 class="text-[16px] font-bold text-[#1D2A2E]">
            06. 12 Chương sách, Đọc thử, Quà tặng, Trọn bộ &amp; CTA cuối
          </h3>
        </div>

        <!-- 12 Chương -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <label class="text-[13.5px] font-bold">
              Mục lục chương sách ({{ model.bookContentAndGifts.chapters.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addChapter"
            >
              + Thêm chương
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              v-model="model.bookContentAndGifts.chaptersEyebrow"
              type="text"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <input
              v-model="model.bookContentAndGifts.chaptersTitle"
              type="text"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <input
            v-model="model.bookContentAndGifts.chaptersDescription"
            type="text"
            class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
          />

          <div class="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            <div
              v-for="(chapter, index) in model.bookContentAndGifts.chapters"
              :key="chapter.id"
              class="p-3 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2"
            >
              <div class="flex items-center gap-2">
                <span class="px-2 py-1 rounded bg-[#FDF0E6] text-[#B4531A] text-[12px] font-bold shrink-0">
                  {{ chapter.chapterNumber }}
                </span>
                <input
                  v-model="chapter.title"
                  type="text"
                  placeholder="Tên chương"
                  class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
                />
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-[7px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                  @click="removeChapter(index)"
                >
                  Xóa
                </button>
              </div>
              <textarea
                v-model="chapter.summary"
                rows="2"
                placeholder="Tóm tắt nội dung chương..."
                class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
              />
              <!-- Mục con bên trong chương (Cha -> Con) -->
              <div class="pt-1.5 border-t border-[#ECE6DC] space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-[11.5px] font-semibold text-[#4C5A60]">
                    Mục con trong chương ({{ chapter.subItems?.length || 0 }})
                  </span>
                  <button
                    type="button"
                    class="text-[11.5px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer"
                    @click="addChapterSubItem(chapter)"
                  >
                    + Thêm mục con
                  </button>
                </div>
                <div
                  v-for="(_, subIdx) in chapter.subItems || []"
                  :key="`${chapter.id}-sub-${subIdx}`"
                  class="flex items-center gap-1.5"
                >
                  <input
                    v-model="chapter.subItems![subIdx]"
                    type="text"
                    placeholder="VD: 1.1 Mục nhỏ trong chương..."
                    class="flex-1 px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12px]"
                  />
                  <button
                    type="button"
                    class="px-2 py-1 text-[11.5px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] rounded-[6px] cursor-pointer"
                    @click="removeChapterSubItem(chapter, subIdx)"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Đọc thử Chương 1 -->
        <div class="pt-4 border-t border-[#E5E0D7] space-y-3">
          <p class="text-[13.5px] font-bold">Đọc thử Chương 1</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              v-model="model.bookContentAndGifts.previewTitle"
              type="text"
              placeholder="Tiêu đề đọc thử"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <input
              v-model="model.bookContentAndGifts.previewDescription"
              type="text"
              placeholder="Mô tả đọc thử"
              class="px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label class="text-[12px] font-semibold">Đoạn mở đầu Chương 1</label>
              <button
                type="button"
                class="text-[11.5px] font-semibold text-[#0B6E6E] cursor-pointer"
                @click="addListItem(model.bookContentAndGifts.previewIntroParagraphs)"
              >
                + Thêm đoạn
              </button>
            </div>
            <div
              v-for="(_, index) in model.bookContentAndGifts.previewIntroParagraphs"
              :key="`intro-${index}`"
              class="flex items-start gap-2"
            >
              <textarea
                v-model="model.bookContentAndGifts.previewIntroParagraphs[index]"
                rows="2"
                class="flex-1 px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
              />
              <button
                type="button"
                class="px-2 py-1 text-[12px] font-semibold text-[#B83232] cursor-pointer"
                @click="removeListItem(model.bookContentAndGifts.previewIntroParagraphs, index)"
              >
                Xóa
              </button>
            </div>
          </div>

          <!-- Tóm tắt đầu chương (Trong chương này bạn sẽ biết) -->
          <details class="rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] p-3.5 space-y-2.5">
            <summary class="text-[12.5px] font-bold text-[#1D2A2E] cursor-pointer select-none">
              Hộp tóm tắt đầu chương ({{ model.bookContentAndGifts.previewHighlightsList.length }} ý)
            </summary>
            <div class="pt-2 space-y-2.5">
              <div>
                <label class="block text-[11.5px] font-semibold text-[#4C5A60] mb-1">
                  Tiêu đề hộp tóm tắt
                </label>
                <input
                  v-model="model.bookContentAndGifts.previewHighlightsTitle"
                  type="text"
                  placeholder="Trong chương này bạn sẽ biết"
                  class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
                />
              </div>
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <label class="text-[11.5px] font-semibold text-[#4C5A60]">
                    Danh sách ý chính
                  </label>
                  <button
                    type="button"
                    class="text-[11.5px] font-semibold text-[#0B6E6E] cursor-pointer"
                    @click="addListItem(model.bookContentAndGifts.previewHighlightsList)"
                  >
                    + Thêm ý
                  </button>
                </div>
                <div
                  v-for="(_, index) in model.bookContentAndGifts.previewHighlightsList"
                  :key="`preview-highlight-${index}`"
                  class="flex items-center gap-2"
                >
                  <input
                    v-model="model.bookContentAndGifts.previewHighlightsList[index]"
                    type="text"
                    class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
                  />
                  <button
                    type="button"
                    class="px-2 py-1 text-[12px] font-semibold text-[#B83232] cursor-pointer"
                    @click="removeListItem(model.bookContentAndGifts.previewHighlightsList, index)"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          </details>

          <!-- Các mục Cha -> Con của Đọc thử Chương 1 -->
          <div class="space-y-3 pt-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p class="text-[13px] font-bold text-[#1D2A2E]">
                  Các mục nội dung đọc thử — Cha → Con ({{ previewSectionsList.length }})
                </p>
                <p class="text-[11.5px] text-[#7A878D]">
                  Thêm/xóa mục cha (VD: 1.1, 1.2, 1.3...) và thêm/xóa các dòng con, đoạn kết, khối Đích đến bên trong từng mục.
                </p>
              </div>
              <button
                type="button"
                class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
                @click="addPreviewSection"
              >
                + Thêm mục cha
              </button>
            </div>

            <div
              v-if="previewSectionsList.length === 0"
              class="rounded-[10px] border border-dashed border-[#D8D2C7] bg-[#FAF7F2] px-4 py-3 text-[12.5px] text-[#5C6B70]"
            >
              Chưa có mục nội dung đọc thử nào. Bấm <strong>+ Thêm mục cha</strong> để tạo mục 1.1, 1.2...
            </div>

            <div
              v-for="(sec, secIndex) in previewSectionsList"
              :key="sec.id"
              class="p-4 rounded-[12px] border border-[#D8D2C7] bg-[#FAF7F2] space-y-3"
            >
              <!-- Thanh điều khiển Mục cha -->
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E5E0D7]">
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-[#0B6E6E] text-white text-[11.5px] font-bold">
                    Mục cha #{{ secIndex + 1 }}
                  </span>
                  <label class="inline-flex items-center gap-1.5 text-[12px] text-[#4C5A60] cursor-pointer select-none">
                    <input
                      v-model="sec.isCollapsible"
                      type="checkbox"
                      class="w-3.5 h-3.5 accent-[#0B6E6E]"
                    />
                    <span>Thu gọn dưới nút “Đọc tiếp”</span>
                  </label>
                </div>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    :disabled="secIndex === 0"
                    class="px-2 py-1 rounded-[6px] border border-[#D8D2C7] bg-white text-[11.5px] font-semibold text-[#1D2A2E] cursor-pointer disabled:opacity-40"
                    title="Đưa lên trên"
                    @click="movePreviewSection(secIndex, -1)"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    :disabled="secIndex === previewSectionsList.length - 1"
                    class="px-2 py-1 rounded-[6px] border border-[#D8D2C7] bg-white text-[11.5px] font-semibold text-[#1D2A2E] cursor-pointer disabled:opacity-40"
                    title="Đưa xuống dưới"
                    @click="movePreviewSection(secIndex, 1)"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    class="px-2.5 py-1 rounded-[7px] text-[12px] font-semibold text-[#B83232] hover:bg-[#FBEAEA] cursor-pointer"
                    @click="removePreviewSection(secIndex)"
                  >
                    Xóa mục cha
                  </button>
                </div>
              </div>

              <!-- Nhãn nút mở rộng nếu bật Thu gọn -->
              <div v-if="sec.isCollapsible">
                <label class="block text-[11.5px] font-semibold text-[#4C5A60] mb-1">
                  Chữ trên nút mở rộng
                </label>
                <input
                  v-model="sec.expandLabel"
                  type="text"
                  placeholder="VD: Đọc tiếp mục 1.2"
                  class="w-full px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
                />
              </div>

              <!-- Tiêu đề & Nội dung chính mục cha -->
              <div>
                <label class="block text-[11.5px] font-semibold text-[#4C5A60] mb-1">
                  Tiêu đề mục cha
                </label>
                <input
                  v-model="sec.title"
                  type="text"
                  placeholder="VD: 1.1 Cuốn sách này sẽ giúp bạn đạt được điều gì?"
                  class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
                />
              </div>

              <div>
                <label class="block text-[11.5px] font-semibold text-[#4C5A60] mb-1">
                  Đoạn dẫn / Nội dung chính
                </label>
                <textarea
                  v-model="sec.lead"
                  rows="3"
                  placeholder="Nhập đoạn văn chính của mục này..."
                  class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
                />
              </div>

              <!-- Mục con: Danh sách gạch đầu dòng -->
              <div class="p-3 rounded-[9px] border border-[#E5E0D7] bg-white/80 space-y-2">
                <div class="flex items-center justify-between">
                  <label class="text-[11.5px] font-bold text-[#1D2A2E]">
                    Danh sách gạch đầu dòng — Mục con ({{ sec.bullets.length }})
                  </label>
                  <button
                    type="button"
                    class="text-[11.5px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer"
                    @click="addListItem(sec.bullets)"
                  >
                    + Thêm dòng con
                  </button>
                </div>
                <input
                  v-if="sec.bullets.length > 0 || (sec.listIntro && sec.listIntro.trim())"
                  v-model="sec.listIntro"
                  type="text"
                  placeholder="Câu dẫn danh sách (VD: Bạn sẽ học được những kỹ thuật cụ thể để:)"
                  class="w-full px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12px]"
                />
                <div
                  v-for="(_, bIndex) in sec.bullets"
                  :key="`${sec.id}-bullet-${bIndex}`"
                  class="flex items-center gap-2"
                >
                  <input
                    v-model="sec.bullets[bIndex]"
                    type="text"
                    placeholder="Nội dung gạch đầu dòng..."
                    class="flex-1 px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12.5px]"
                  />
                  <button
                    type="button"
                    class="px-2 py-1 text-[11.5px] font-semibold text-[#B83232] cursor-pointer"
                    @click="removeListItem(sec.bullets, bIndex)"
                  >
                    Xóa
                  </button>
                </div>
              </div>

              <!-- Mục con: Các đoạn kết -->
              <div class="p-3 rounded-[9px] border border-[#E5E0D7] bg-white/80 space-y-2">
                <div class="flex items-center justify-between">
                  <label class="text-[11.5px] font-bold text-[#1D2A2E]">
                    Các đoạn kết bổ sung ({{ sec.closingParagraphs.length }})
                  </label>
                  <button
                    type="button"
                    class="text-[11.5px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer"
                    @click="addListItem(sec.closingParagraphs)"
                  >
                    + Thêm đoạn kết
                  </button>
                </div>
                <div
                  v-for="(_, pIndex) in sec.closingParagraphs"
                  :key="`${sec.id}-closing-${pIndex}`"
                  class="flex items-start gap-2"
                >
                  <textarea
                    v-model="sec.closingParagraphs[pIndex]"
                    rows="2"
                    placeholder="Nội dung đoạn kết..."
                    class="flex-1 px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12.5px]"
                  />
                  <button
                    type="button"
                    class="px-2 py-1 text-[11.5px] font-semibold text-[#B83232] cursor-pointer"
                    @click="removeListItem(sec.closingParagraphs, pIndex)"
                  >
                    Xóa
                  </button>
                </div>
              </div>

              <!-- Mục con: Khối nhấn mạnh / Đích đến (tùy chọn) -->
              <details
                :open="Boolean((sec.calloutHeading && sec.calloutHeading.trim()) || sec.calloutBullets.length > 0)"
                class="rounded-[9px] border border-[#CBE0DC] bg-[#F4FAF8] p-3 space-y-2"
              >
                <summary class="text-[12px] font-bold text-[#0B6E6E] cursor-pointer select-none">
                  Khối nhấn mạnh / Đích đến trong mục này ({{ sec.calloutBullets.length }} ý)
                </summary>
                <div class="pt-2 space-y-2">
                  <input
                    v-model="sec.calloutHeading"
                    type="text"
                    placeholder="Tiêu đề khối nhấn mạnh (VD: Đích đến của cuốn sách này — để trống nếu không dùng)"
                    class="w-full px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12.5px] font-semibold"
                  />
                  <textarea
                    v-model="sec.calloutIntro"
                    rows="2"
                    placeholder="Đoạn dẫn khối nhấn mạnh..."
                    class="w-full px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12px]"
                  />
                  <div class="space-y-1.5">
                    <div class="flex items-center justify-between">
                      <span class="text-[11.5px] font-semibold text-[#4C5A60]">
                        Danh sách ý mục tiêu ({{ sec.calloutBullets.length }})
                      </span>
                      <button
                        type="button"
                        class="text-[11.5px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer"
                        @click="addListItem(sec.calloutBullets)"
                      >
                        + Thêm mục tiêu
                      </button>
                    </div>
                    <div
                      v-for="(_, gIndex) in sec.calloutBullets"
                      :key="`${sec.id}-callout-${gIndex}`"
                      class="flex items-center gap-2"
                    >
                      <input
                        v-model="sec.calloutBullets[gIndex]"
                        type="text"
                        placeholder="Nội dung mục tiêu..."
                        class="flex-1 px-2.5 py-1.5 rounded-[7px] border border-[#D8D2C7] bg-white text-[12.5px]"
                      />
                      <button
                        type="button"
                        class="px-2 py-1 text-[11.5px] font-semibold text-[#B83232] cursor-pointer"
                        @click="removeListItem(sec.calloutBullets, gIndex)"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </div>

          <div class="pt-1">
            <label class="block text-[11.5px] font-semibold text-[#4C5A60] mb-1">
              Chữ nút CTA sau phần đọc thử
            </label>
            <input
              v-model="model.bookContentAndGifts.previewFooterCtaText"
              type="text"
              placeholder="Chữ nút CTA sau đọc thử"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>

        <!-- 2 Quà tặng & Trọn bộ nhận được -->
        <div class="pt-4 border-t border-[#E5E0D7] space-y-3">
          <div class="flex items-center justify-between">
            <label class="text-[13.5px] font-bold">
              Quà tặng kèm ({{ model.bookContentAndGifts.gifts.length }})
            </label>
            <button
              type="button"
              class="px-3 py-1.5 rounded-[8px] border border-dashed border-[#0B6E6E] bg-[#E3F1EF] text-[#0B6E6E] text-[12px] font-semibold cursor-pointer"
              @click="addBonusGift"
            >
              + Thêm quà tặng
            </button>
          </div>
          <div
            v-for="(gift, index) in model.bookContentAndGifts.gifts"
            :key="gift.id"
            class="p-3.5 rounded-[10px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-2"
          >
            <div class="grid grid-cols-1 sm:grid-cols-[140px_1fr_auto] gap-2 items-center">
              <input
                v-model="gift.badgeLabel"
                type="text"
                class="px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[12px] font-bold"
              />
              <input
                v-model="gift.title"
                type="text"
                class="px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-semibold"
              />
              <button
                type="button"
                class="px-2.5 py-1 rounded-[7px] text-[12px] font-semibold text-[#B83232] cursor-pointer"
                @click="removeBonusGift(index)"
              >
                Xóa
              </button>
            </div>
            <textarea
              v-model="gift.description"
              rows="2"
              class="w-full px-3 py-2 rounded-[8px] border border-[#D8D2C7] bg-white text-[12.5px]"
            />
          </div>

          <!-- Trọn bộ nhận được -->
          <div class="p-4 rounded-[12px] border border-[#E5E0D7] bg-[#FAF7F2] space-y-3">
            <div class="flex items-center justify-between">
              <p class="text-[13px] font-bold">Thẻ Trọn bộ nhận được</p>
              <button
                type="button"
                class="text-[12px] font-semibold text-[#0B6E6E] cursor-pointer"
                @click="addBundleItem"
              >
                + Thêm quyền lợi
              </button>
            </div>
            <div
              v-for="(_, index) in model.bookContentAndGifts.bundleIncludedItems"
              :key="`bundle-${index}`"
              class="flex items-center gap-2"
            >
              <input
                v-model="model.bookContentAndGifts.bundleIncludedItems[index]"
                type="text"
                class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
              />
              <button
                type="button"
                class="px-2 py-1 text-[12px] font-semibold text-[#B83232] cursor-pointer"
                @click="removeBundleItem(index)"
              >
                Xóa
              </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
              <div>
                <label class="block text-[11.5px] font-semibold mb-1">Giá hiển thị tham khảo</label>
                <input
                  v-model="model.bookContentAndGifts.bundleDisplayPrice"
                  type="text"
                  class="w-full px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px] font-bold"
                />
              </div>
              <div>
                <label class="block text-[11.5px] font-semibold mb-1">Chữ nút CTA</label>
                <input
                  v-model="model.bookContentAndGifts.bundleCtaText"
                  type="text"
                  class="w-full px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
                />
              </div>
              <div>
                <label class="block text-[11.5px] font-semibold mb-1">Link nút CTA</label>
                <input
                  v-model="model.bookContentAndGifts.bundleCtaHref"
                  type="text"
                  class="w-full px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
                />
              </div>
            </div>
            <input
              v-model="model.bookContentAndGifts.bundleDailyBreakdownNote"
              type="text"
              placeholder="Ghi chú chia theo ngày..."
              class="w-full px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>

        <!-- Cộng đồng & CTA cuối -->
        <div class="pt-4 border-t border-[#E5E0D7] space-y-3">
          <div class="flex items-center justify-between">
            <label class="text-[13.5px] font-bold">
              Gạch đầu dòng khối Cộng đồng ({{ model.communityAndFinalCta.communityPerks.length }})
            </label>
            <button
              type="button"
              class="text-[12px] font-semibold text-[#0B6E6E] cursor-pointer"
              @click="addCommunityPerk"
            >
              + Thêm ý
            </button>
          </div>
          <div
            v-for="(_, index) in model.communityAndFinalCta.communityPerks"
            :key="`perk-${index}`"
            class="flex items-center gap-2"
          >
            <input
              v-model="model.communityAndFinalCta.communityPerks[index]"
              type="text"
              class="flex-1 px-3 py-1.5 rounded-[8px] border border-[#D8D2C7] bg-white text-[13px]"
            />
            <button
              type="button"
              class="px-2 py-1 text-[12px] font-semibold text-[#B83232] cursor-pointer"
              @click="removeCommunityPerk(index)"
            >
              Xóa
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div>
              <label class="block text-[12px] font-semibold mb-1">Tiêu đề CTA cuối</label>
              <input
                v-model="model.communityAndFinalCta.finalCtaTitle"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
            <div>
              <label class="block text-[12px] font-semibold mb-1">Tên tác giả ký cuối</label>
              <input
                v-model="model.communityAndFinalCta.finalCtaAuthorName"
                type="text"
                class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
              />
            </div>
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1">Mô tả CTA cuối</label>
            <textarea
              v-model="model.communityAndFinalCta.finalCtaDescription"
              rows="2"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
          <div>
            <label class="block text-[12px] font-semibold mb-1">Câu nhắn in nghiêng cuối trang</label>
            <input
              v-model="model.communityAndFinalCta.finalCtaQuoteText"
              type="text"
              class="w-full px-3 py-2 rounded-[9px] border border-[#D8D2C7] bg-white text-[13px]"
            />
          </div>
        </div>
      </template>
    </div>
  </div>
  </div>
</template>
