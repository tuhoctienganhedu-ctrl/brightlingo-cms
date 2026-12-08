<template>
  <div class="p-4 sm:p-6 md:p-8 pb-16 flex flex-col gap-4 sm:gap-5 max-w-[1440px] mx-auto min-h-full font-sans text-[#1D2A2E]">
    <!-- Breadcrumb & Title -->
    <div class="flex flex-col gap-1">
      <nav aria-label="Đường dẫn" class="text-sm text-[#4C5A60] flex items-center gap-1.5">
        <router-link to="/courses" class="text-[#4C5A60] hover:text-[#0B6E6E] transition-colors">
          Ebook &amp; Khóa học
        </router-link>
        <span>/</span>
        <span class="font-medium text-[#1D2A2E]">{{ isEdit ? 'Sửa' : 'Thêm mới' }}</span>
      </nav>
      <h1 class="m-0 font-serif font-bold text-2xl sm:text-[30px] text-[#1D2A2E] leading-tight">
        {{ form.title || (isEdit ? (form.productType === 'EBOOK' ? 'Chỉnh sửa Ebook' : 'Chỉnh sửa khóa học') : (form.productType === 'EBOOK' ? 'Thêm Ebook mới' : 'Thêm khóa học mới')) }}
      </h1>
    </div>

    <!-- Loading State for Edit mode -->
    <div v-if="isLoading" class="bg-white rounded-2xl border border-[#E5E0D7] p-12 text-center text-[#4C5A60]">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-[#0B6E6E] border-t-transparent mb-3"></div>
      <p class="font-medium text-sm">Đang tải thông tin khóa học từ lingo-api...</p>
    </div>

    <!-- Main Content Layout (Form + Sticky Sidebar) -->
    <div v-else class="flex flex-wrap gap-6 items-start">
      <!-- Left Column: Form Sections -->
      <form @submit.prevent="handleSave" class="flex-[999_1_560px] min-w-0 flex flex-col gap-5">
        <!-- 1. Thông tin cơ bản -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
          <h2 class="m-0 text-[19px] font-semibold text-[#1D2A2E]">1. Thông tin cơ bản</h2>

          <!-- Loại sản phẩm: Ebook (ưu tiên mặc định) hoặc Khóa học -->
          <div class="flex flex-col gap-1.5">
            <span class="font-medium text-[15px] text-[#1D2A2E]">Loại sản phẩm *</span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Loại sản phẩm">
              <button
                type="button"
                role="radio"
                :aria-checked="form.productType === 'EBOOK'"
                @click="selectProductType('EBOOK')"
                :class="[
                  'text-left p-3.5 rounded-xl border-[1.5px] transition-all cursor-pointer flex items-start gap-3',
                  form.productType === 'EBOOK'
                    ? 'border-[#E8873A] bg-[#FFF8F0] shadow-xs'
                    : 'border-[#D8D2C7] bg-white hover:bg-[#FAF7F2]'
                ]"
              >
                <span
                  :class="[
                    'mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0',
                    form.productType === 'EBOOK' ? 'border-[#E8873A]' : 'border-[#9AA4A8]'
                  ]"
                >
                  <span v-if="form.productType === 'EBOOK'" class="w-2 h-2 rounded-full bg-[#E8873A]"></span>
                </span>
                <div>
                  <div class="font-bold text-[15px] text-[#1D2A2E]">Ebook / Tài liệu số</div>
                  <div class="text-[12.5px] text-[#4C5A60] mt-0.5">
                    Sách PDF, bộ quà tặng &amp; tài liệu tải trọn đời (ưu tiên bán hiện tại)
                  </div>
                </div>
              </button>

              <button
                type="button"
                role="radio"
                :aria-checked="form.productType === 'COURSE'"
                @click="selectProductType('COURSE')"
                :class="[
                  'text-left p-3.5 rounded-xl border-[1.5px] transition-all cursor-pointer flex items-start gap-3',
                  form.productType === 'COURSE'
                    ? 'border-[#0B6E6E] bg-[#E6F2F0] shadow-xs'
                    : 'border-[#D8D2C7] bg-white hover:bg-[#FAF7F2]'
                ]"
              >
                <span
                  :class="[
                    'mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0',
                    form.productType === 'COURSE' ? 'border-[#0B6E6E]' : 'border-[#9AA4A8]'
                  ]"
                >
                  <span v-if="form.productType === 'COURSE'" class="w-2 h-2 rounded-full bg-[#0B6E6E]"></span>
                </span>
                <div>
                  <div class="font-bold text-[15px] text-[#1D2A2E]">Khóa học</div>
                  <div class="text-[12.5px] text-[#4C5A60] mt-0.5">
                    Khóa học video bài giảng + PDF + Audio theo lộ trình
                  </div>
                </div>
              </button>
            </div>
          </div>

          <label class="flex flex-col gap-1.5 font-medium text-[15px]">
            {{ form.productType === 'EBOOK' ? 'Tên Ebook *' : 'Tên khóa học *' }}
            <input
              v-model="form.title"
              type="text"
              required
              @input="onTitleInput"
              :placeholder="form.productType === 'EBOOK' ? 'VD: Ebook “Tôi tự học tiếng Anh” + 2 Quà tặng' : 'VD: Mẹ dạy con tiếng Anh tại nhà'"
              class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[16px] outline-none transition-colors"
            />
          </label>

          <div class="flex flex-col gap-1.5">
            <label for="slug" class="font-medium text-[15px] flex items-center justify-between">
              <span>Đường dẫn (slug) *</span>
              <span v-if="slugError" class="text-xs font-semibold text-rose-600">{{ slugError }}</span>
            </label>
            <div :class="['flex border-[1.5px] rounded-xl overflow-hidden transition-colors', slugError ? 'border-rose-500 focus-within:border-rose-600 bg-rose-50/20' : 'border-[#D8D2C7] focus-within:border-[#0B6E6E]']">
              <span class="flex items-center px-3 bg-[#FAF7F2] text-[#4C5A60] border-r border-[#E5E0D7] text-[15px] select-none whitespace-nowrap">
                {{ frontendHostLabel }}/{{ productRouteSegment }}/
              </span>
              <input
                id="slug"
                v-model="form.slug"
                type="text"
                required
                @input="() => { isManualSlug = true; slugError = ''; }"
                :placeholder="form.productType === 'EBOOK' ? 'toi-tu-hoc-tieng-anh' : 'me-day-con-tieng-anh'"
                class="flex-1 min-w-0 h-[46px] border-0 px-3 text-[16px] outline-none"
              />
            </div>
            <span v-if="slugError" class="text-[13px] text-rose-600 font-medium">
              {{ slugError }}
            </span>
            <span v-else class="text-[13px] text-[#4C5A60]">
              Chỉ chữ thường không dấu, số và dấu “-”. Đổi slug sau khi đã chạy quảng cáo sẽ làm hỏng link cũ.
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <!-- Category -->
            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              Danh mục
              <select
                v-model="form.categoryId"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3 text-[15px] bg-white outline-none transition-colors"
              >
                <option v-for="cat in filteredCategories" :key="cat.id" :value="cat.id">
                  {{ cat.name }}
                </option>
              </select>
            </label>

            <!-- Tag Badge -->
            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              Nhãn hiển thị
              <input
                v-model="form.tagBadge"
                type="text"
                :placeholder="form.productType === 'EBOOK' ? 'VD: 12 chương · 171 trang · 2 Quà tặng' : 'VD: 32 video · 6 PDF · Audio'"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
              />
            </label>

            <!-- Duration -->
            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              {{ form.productType === 'EBOOK' ? 'Số trang / Quy cách' : 'Tổng thời lượng' }}
              <input
                v-model="form.duration"
                type="text"
                :placeholder="form.productType === 'EBOOK' ? 'VD: 171 trang PDF' : 'VD: 9 giờ'"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
              />
            </label>
          </div>

          <label class="flex flex-col gap-1.5 font-medium text-[15px]">
            Mô tả ngắn (hiện dưới tiêu đề)
            <textarea
              v-model="form.description"
              rows="3"
              placeholder="Lộ trình 8 tuần, mỗi ngày 15 phút: bố mẹ – kể cả khi không giỏi tiếng Anh – vẫn tự tin trò chuyện tiếng Anh cùng con 4–10 tuổi."
              class="border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl p-3 text-[15px] outline-none resize-y transition-colors"
            ></textarea>
          </label>
        </section>

        <!-- 2. Giá bán -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
          <h2 class="m-0 text-[19px] font-semibold text-[#1D2A2E]">2. Giá bán</h2>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              Giá bán (đ) *
              <input
                v-model.number="form.price"
                type="number"
                min="0"
                required
                placeholder="399000"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[16px] outline-none transition-colors"
              />
            </label>

            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              Giá gốc – gạch ngang (đ)
              <input
                v-model.number="form.originalPrice"
                type="number"
                min="0"
                placeholder="699000"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[16px] outline-none transition-colors"
              />
            </label>

            <div class="h-12 flex items-center">
              <span class="bg-[#FDF0E3] text-[#B4531A] font-semibold text-[14px] px-3.5 py-2 rounded-lg">
                Hiển thị: Tiết kiệm {{ formatVND(savingsAmount) }}
              </span>
            </div>
          </div>
        </section>

        <!-- 3. Hình ảnh & video -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
          <h2 class="m-0 text-[19px] font-semibold text-[#1D2A2E]">3. Hình ảnh & video</h2>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- Cover image -->
            <div class="flex flex-col gap-1.5">
              <div class="flex justify-between items-center">
                <span class="font-medium text-[15px]">
                  {{ form.productType === 'EBOOK' ? 'Ảnh bìa Ebook' : 'Ảnh bìa khóa học (1200×800)' }}
                </span>
                <button
                  type="button"
                  @click="triggerImageUpload"
                  :disabled="isUploadingImage"
                  class="text-[13px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer flex items-center gap-1 disabled:opacity-60"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path></svg>
                  <span>{{ isUploadingImage ? 'Đang tải...' : 'Tải ảnh từ laptop' }}</span>
                </button>
                <input
                  ref="imageFileInput"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="onImageFileSelected"
                />
              </div>

              <div
                v-if="form.image"
                class="relative h-[150px] rounded-xl overflow-hidden border border-[#D8D2C7] group"
              >
                <img :src="form.image" alt="Cover" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity">
                  <button
                    type="button"
                    @click="triggerImageUpload"
                    class="px-3 py-1.5 bg-white text-xs font-semibold rounded-lg shadow cursor-pointer"
                  >
                    Tải ảnh khác
                  </button>
                  <button
                    type="button"
                    @click="promptChangeImage"
                    class="px-3 py-1.5 bg-white text-xs font-semibold rounded-lg shadow cursor-pointer"
                  >
                    Đổi URL
                  </button>
                  <button
                    type="button"
                    @click="form.image = ''"
                    class="px-3 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-lg shadow cursor-pointer"
                  >
                    Xóa
                  </button>
                </div>
              </div>
              <div
                v-else
                class="h-[150px] border-2 border-dashed border-[#C9C2B6] rounded-xl bg-[#FAF7F2] flex flex-col items-center justify-center gap-2 text-[#4C5A60] text-[15px]"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B6E6E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path>
                </svg>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    @click="triggerImageUpload"
                    class="border-0 bg-none text-[#0B6E6E] font-semibold text-[15px] cursor-pointer hover:underline"
                  >
                    Tải ảnh từ laptop
                  </button>
                  <span>hoặc</span>
                  <button
                    type="button"
                    @click="promptChangeImage"
                    class="border-0 bg-none text-[#0B6E6E] font-semibold text-[15px] cursor-pointer hover:underline"
                  >
                    nhập URL
                  </button>
                </div>
              </div>
            </div>

            <!-- Video giới thiệu (YouTube hoặc tải trực tiếp file MP4/WebM từ laptop) -->
            <div class="flex flex-col gap-1.5">
              <div class="flex justify-between items-center">
                <span class="font-medium text-[15px]">Video giới thiệu bài giảng</span>
                <button
                  type="button"
                  @click="triggerVideoUpload"
                  :disabled="isUploadingVideo"
                  class="text-[13px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer flex items-center gap-1 disabled:opacity-60"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path></svg>
                  <span>{{ isUploadingVideo ? 'Đang tải lên...' : 'Tải video từ laptop (.mp4, .webm)' }}</span>
                </button>
                <input
                  ref="videoFileInput"
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,video/x-matroska"
                  class="hidden"
                  @change="onVideoFileSelected"
                />
              </div>

              <input
                v-model="form.videoUrl"
                type="url"
                placeholder="Dán link YouTube (https://youtu.be/...) hoặc bấm Tải video từ laptop ở trên"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
              />

              <div v-if="form.videoUrl" class="flex items-center justify-between text-xs bg-[#E6F2F0] text-[#08585A] p-2 rounded-lg font-mono">
                <span class="truncate max-w-[280px]">Đã gắn video: {{ form.videoUrl }}</span>
                <button type="button" @click="form.videoUrl = ''" class="text-red-600 font-bold hover:underline ml-2 cursor-pointer">Gỡ bỏ</button>
              </div>

              <span class="text-[13px] font-normal text-[#4C5A60]">
                Hỗ trợ link YouTube hoặc tải trực tiếp video từ laptop. Để trống thì trang chi tiết hiển thị ảnh bìa.
              </span>
            </div>
          </div>
        </section>

        <!-- 4. Nội dung trang chi tiết -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-4 sm:p-6 flex flex-col gap-5 shadow-sm">
          <h2 class="m-0 text-[19px] font-semibold text-[#1D2A2E]">4. Nội dung trang chi tiết</h2>

          <!-- Lợi ích -->
          <div class="flex flex-col gap-2.5">
            <span class="font-medium text-[15px]">
              {{ form.productType === 'EBOOK' ? 'Lợi ích (“Bạn nhận được gì từ Ebook này?”)' : 'Lợi ích (“Sau khóa học, bạn sẽ”)' }}
            </span>
            <div
              v-for="(benefit, bIndex) in benefits"
              :key="'benefit-' + bIndex"
              class="flex gap-2 items-center"
            >
              <input
                v-model="benefit.title"
                type="text"
                :placeholder="'Lợi ích ' + (bIndex + 1)"
                class="flex-1 h-11 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3 text-[15px] outline-none transition-colors"
              />
              <button
                type="button"
                @click="removeBenefit(bIndex)"
                class="w-11 h-11 rounded-xl border border-[#E5E0D7] bg-white hover:bg-red-50 text-[#4C5A60] hover:text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                title="Xóa lợi ích này"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M6 6l12 12M18 6 6 18"></path>
                </svg>
              </button>
            </div>
            <button
              type="button"
              @click="addBenefit"
              class="self-start h-10 px-3.5 rounded-xl border-[1.5px] border-dashed border-[#9FC9C2] bg-white hover:bg-[#E6F2F0] text-[#0B6E6E] font-semibold text-[14px] cursor-pointer transition-colors"
            >
              + Thêm lợi ích
            </button>
          </div>

          <!-- Giáo trình / Mục lục -->
          <div class="flex flex-col gap-3 border-t border-[#EFEBE4] pt-4">
            <div class="flex items-center justify-between gap-3">
              <span class="font-medium text-[15px]">
                {{ form.productType === 'EBOOK' ? 'Mục lục / Giáo trình Ebook' : 'Giáo trình chi tiết' }}
              </span>
              <button
                v-if="sections.length > 0"
                type="button"
                @click="clearAllSections"
                class="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline cursor-pointer"
              >
                Xóa toàn bộ ({{ sections.length }} phần)
              </button>
            </div>
            <div
              v-if="sections.length === 0"
              class="rounded-xl border border-dashed border-[#D8D2C7] bg-[#FCFAF7] px-4 py-3.5 text-[13.5px] text-[#5C6B70]"
            >
              Chưa có mục lục / giáo trình nào. Bấm <strong>+ Thêm phần</strong> bên dưới để tự nhập cho {{ form.productType === 'EBOOK' ? 'Ebook' : 'khóa học' }}, hoặc để trống và bấm <strong>Lưu</strong> nếu không muốn hiển thị phần này.
            </div>
            <div
              v-for="(sec, sIndex) in sections"
              :key="'sec-' + sIndex"
              class="border border-[#E5E0D7] rounded-xl p-3.5 flex flex-col gap-2.5 bg-[#FCFAF7]"
            >
              <div class="flex justify-between items-center gap-3">
                <input
                  v-model="sec.title"
                  type="text"
                  class="font-semibold text-[15px] bg-transparent border-b border-transparent focus:border-[#0B6E6E] outline-none flex-1"
                  placeholder="Tiêu đề phần học..."
                />
                <div class="flex items-center gap-2">
                  <span class="text-[13px] text-[#4C5A60]">{{ sec.lessons.length }} bài</span>
                  <button
                    type="button"
                    @click="removeSection(sIndex)"
                    class="text-xs text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    Xóa phần
                  </button>
                </div>
              </div>

              <!-- Lessons in section -->
              <div
                v-for="(lesson, lIndex) in sec.lessons"
                :key="'lesson-' + lIndex"
                class="grid grid-cols-[1fr_100px_90px_36px] gap-2 text-sm items-center"
              >
                <input
                  v-model="lesson.title"
                  type="text"
                  placeholder="Tên bài học"
                  class="h-9 border border-[#D8D2C7] focus:border-[#0B6E6E] rounded-lg px-2.5 bg-white outline-none"
                />
                <select
                  v-model="lesson.type"
                  class="h-9 border border-[#D8D2C7] focus:border-[#0B6E6E] rounded-lg px-2 bg-white outline-none"
                >
                  <option value="Video">Video</option>
                  <option value="PDF">PDF</option>
                  <option value="Audio">Audio</option>
                </select>
                <input
                  v-model="lesson.duration"
                  type="text"
                  placeholder="12:40"
                  class="h-9 border border-[#D8D2C7] focus:border-[#0B6E6E] rounded-lg px-2 bg-white outline-none"
                />
                <button
                  type="button"
                  @click="removeLesson(sec, lIndex)"
                  class="w-9 h-9 rounded-lg border border-[#E5E0D7] hover:bg-red-50 text-[#4C5A60] hover:text-red-600 flex items-center justify-center cursor-pointer"
                  title="Xóa bài"
                >
                  ✕
                </button>
              </div>

              <button
                type="button"
                @click="addLesson(sec)"
                class="self-start h-8 px-3 rounded-lg border border-dashed border-[#9FC9C2] bg-white hover:bg-[#E6F2F0] text-[#0B6E6E] font-medium text-[13px] cursor-pointer mt-1"
              >
                + Thêm bài
              </button>
            </div>

            <button
              type="button"
              @click="addSection"
              class="self-start h-10 px-3.5 rounded-xl border-[1.5px] border-dashed border-[#9FC9C2] bg-white hover:bg-[#E6F2F0] text-[#0B6E6E] font-semibold text-[14px] cursor-pointer"
            >
              + Thêm phần
            </button>
          </div>

          <!-- Câu hỏi thường gặp -->
          <div class="flex flex-col gap-3 border-t border-[#EFEBE4] pt-4">
            <span class="font-medium text-[15px]">
              {{ form.productType === 'EBOOK' ? 'Câu hỏi thường gặp của Ebook này' : 'Câu hỏi thường gặp của khóa này' }}
            </span>
            <div
              v-for="(faq, fIndex) in faqs"
              :key="'faq-' + fIndex"
              class="border border-[#E5E0D7] rounded-xl p-3.5 flex flex-col gap-2 bg-[#FCFAF7]"
            >
              <div class="flex justify-between items-center gap-2">
                <input
                  v-model="faq.question"
                  type="text"
                  placeholder="VD: Con tôi 3 tuổi học được không?"
                  class="font-semibold text-[15px] bg-white border border-[#D8D2C7] rounded-lg px-3 py-1.5 flex-1 outline-none focus:border-[#0B6E6E]"
                />
                <button
                  type="button"
                  @click="removeFaq(fIndex)"
                  class="text-xs text-red-500 hover:text-red-700 cursor-pointer"
                >
                  Xóa
                </button>
              </div>
              <textarea
                v-model="faq.answer"
                rows="2"
                placeholder="Câu trả lời chi tiết..."
                class="text-[14px] bg-white border border-[#D8D2C7] rounded-lg p-2.5 outline-none focus:border-[#0B6E6E]"
              ></textarea>
            </div>
            <button
              type="button"
              @click="addFaq"
              class="self-start h-10 px-3.5 rounded-xl border-[1.5px] border-dashed border-[#9FC9C2] bg-white hover:bg-[#E6F2F0] text-[#0B6E6E] font-semibold text-[14px] cursor-pointer"
            >
              + Thêm câu hỏi
            </button>
          </div>
        </section>

        <!-- 5. Bàn giao tự động sau khi thanh toán -->
        <section class="bg-white border-2 border-[#9FC9C2] rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
          <div>
            <h2 class="m-0 text-[19px] font-semibold text-[#1D2A2E]">5. Bàn giao tự động sau khi thanh toán</h2>
            <p class="m-0 text-[14px] text-[#4C5A60] mt-0.5">
              Hệ thống gửi email này ngay khi ngân hàng xác nhận đã nhận tiền (BankNoti / PayOS Webhook).
            </p>
          </div>

          <div class="flex flex-col gap-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label for="resource-link-input" class="font-medium text-[15px]">
                {{ form.productType === 'EBOOK' ? 'Link tải Ebook & quà tặng (Google Drive / PDF / Cloudflare R2) *' : 'Link Google Drive / Tài liệu khóa học *' }}
              </label>
              <div class="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  @click="triggerDocumentUpload"
                  :disabled="isUploadingDocument || isMirroringDocument"
                  class="text-[13px] font-semibold text-[#0B6E6E] hover:underline cursor-pointer flex items-center gap-1 disabled:opacity-60"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path></svg>
                  <span>{{ documentUploadStatusText || 'Tải PDF / ZIP lên Cloudflare R2' }}</span>
                </button>
                <button
                  type="button"
                  @click="triggerFolderUpload"
                  :disabled="isUploadingDocument || isMirroringDocument"
                  class="text-[13px] font-semibold text-[#B45309] hover:underline cursor-pointer flex items-center gap-1 disabled:opacity-60"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                  <span>Chọn cả thư mục (tự nén &amp; đẩy Cloudflare R2)</span>
                </button>
                <button
                  v-if="canManualMirrorToR2"
                  type="button"
                  @click="mirrorExternalLinkToR2(true)"
                  :disabled="isUploadingDocument || isMirroringDocument"
                  class="text-[13px] font-semibold text-[#0F766E] hover:underline cursor-pointer disabled:opacity-60"
                >
                  {{ isMirroringDocument ? 'Đang lưu sang Cloudflare R2...' : 'Đẩy link này lên Cloudflare R2' }}
                </button>
                <input
                  ref="documentFileInput"
                  type="file"
                  accept=".pdf,.zip,.rar,.epub,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.mp3,.m4a,.mp4"
                  class="hidden"
                  @change="onDocumentFileSelected"
                />
                <input
                  ref="folderUploadInput"
                  type="file"
                  multiple
                  class="hidden"
                  @change="onFolderSelected"
                />
              </div>
            </div>

            <input
              id="resource-link-input"
              v-model="form.resourceLink"
              type="url"
              required
              @blur="onResourceLinkBlur"
              placeholder="https://drive.google.com/file/d/... hoặc tải PDF / thư mục lên Cloudflare R2 ở trên"
              class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] font-mono outline-none transition-colors"
            />
            <span class="text-[13px] font-normal text-[#4C5A60]">
              Hỗ trợ tải PDF/ZIP/cả thư mục từ máy lên Cloudflare R2, hoặc dán link file / thư mục Google Drive công khai (tự nén &amp; lưu về Cloudflare R2).
            </span>

            <!-- Cảnh báo CHỈ hiện khi admin dán link cả thư mục (Folder) -->
            <div
              v-if="isResourceLinkFolder"
              class="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-[13px] text-amber-900 leading-relaxed"
            >
              <p class="m-0 font-semibold text-amber-950">
                ⚠️ Bạn đang dán link Thư mục (Folder)
              </p>
              <ul class="m-0 mt-1.5 pl-5 space-y-1">
                <li>
                  Link này sau khi khách thanh toán xong sẽ <strong>mở trang thư mục Google Drive</strong> để xem/tải từng file, <strong>KHÔNG tự tải cả thư mục về máy ngay được</strong>.
                </li>
                <li>
                  <strong>Nếu muốn khách tải trọn bộ về máy:</strong> hãy bấm nút <strong>“Chọn cả thư mục (tự nén &amp; đẩy Cloudflare R2)”</strong> hoặc <strong>“Tải PDF / ZIP lên Cloudflare R2”</strong> ở ngay phía trên.
                </li>
              </ul>
            </div>

            <div
              v-if="documentMirrorHint && (!isResourceLinkFolder || documentMirrorSeverity === 'error')"
              :class="
                documentMirrorSeverity === 'error'
                  ? 'rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-3 text-[13px] font-medium text-rose-900 leading-relaxed'
                  : 'rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-3 text-[13px] font-medium text-amber-900 leading-relaxed'
              "
            >
              {{ documentMirrorHint }}
            </div>
          </div>

          <label class="flex flex-col gap-1.5 font-medium text-[15px]">
            Tiêu đề email
            <input
              v-model="emailSubject"
              type="text"
              placeholder="[EngNest] Khóa học {ten_khoa_hoc} của bạn đã sẵn sàng"
              class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
            />
          </label>

          <label class="flex flex-col gap-1.5 font-medium text-[15px]">
            Nội dung email
            <textarea
              v-model="emailBody"
              rows="7"
              class="border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl p-3.5 text-[15px] leading-relaxed outline-none resize-y transition-colors"
            ></textarea>
          </label>

          <div class="flex flex-wrap gap-2 items-center text-[14px] pt-1">
            <span class="text-[#4C5A60]">Chèn biến:</span>
            <button
              v-for="tag in ['{ho_ten}', '{ma_don}', '{ten_khoa_hoc}', '{link_drive}']"
              :key="tag"
              type="button"
              @click="insertTag(tag)"
              class="h-8 px-2.5 rounded-lg border border-[#C9DCD8] bg-[#E6F2F0] text-[#08585A] font-semibold text-[13px] hover:bg-[#d4ece8] cursor-pointer transition-colors"
            >
              {{ tag }}
            </button>
            <div class="flex-1"></div>
            <button
              type="button"
              @click="sendTestEmail"
              class="h-9 px-3.5 rounded-xl border-[1.5px] border-[#0B6E6E] bg-white hover:bg-[#E6F2F0] text-[#0B6E6E] font-semibold text-[14px] cursor-pointer transition-colors"
            >
              Gửi email thử cho tôi
            </button>
          </div>
        </section>

        <!-- 6. SEO cho Google & chia sẻ mạng xã hội -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
          <div>
            <h2 class="m-0 text-[19px] font-semibold text-[#1D2A2E]">6. SEO cho Google & chia sẻ mạng xã hội</h2>
            <p class="m-0 text-[14px] text-[#4C5A60] mt-0.5">
              Các trường này sinh ra thẻ &lt;title&gt;, meta description, Open Graph, canonical và dữ liệu có cấu trúc Schema.
            </p>
          </div>

          <!-- SEO Title -->
          <div class="flex flex-col gap-1.5">
            <div class="flex justify-between items-center">
              <label for="seo-title" class="font-medium text-[15px]">Tiêu đề SEO</label>
              <span :class="['text-[14px] font-semibold', form.seoTitle.length > 60 ? 'text-[#B42318]' : 'text-[#155C35]']">
                {{ form.seoTitle.length }}/60
              </span>
            </div>
            <input
              id="seo-title"
              v-model="form.seoTitle"
              type="text"
              @input="isManualSeoTitle = true"
              placeholder="VD: Mẹ dạy con tiếng Anh tại nhà – Video & PDF | EngNest"
              class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
            />
            <div class="h-1.5 rounded-full bg-[#ECE7DE] overflow-hidden">
              <div
                class="h-full transition-all duration-300"
                :style="{
                  width: Math.min(100, Math.round((form.seoTitle.length / 60) * 100)) + '%',
                  backgroundColor: form.seoTitle.length > 60 ? '#B42318' : form.seoTitle.length >= 40 ? '#1E7A47' : '#E8873A'
                }"
              ></div>
            </div>
          </div>

          <!-- SEO Description -->
          <div class="flex flex-col gap-1.5">
            <div class="flex justify-between items-center">
              <label for="seo-desc" class="font-medium text-[15px]">Mô tả SEO (meta description)</label>
              <span :class="['text-[14px] font-semibold', form.seoDescription.length > 160 ? 'text-[#B42318]' : 'text-[#155C35]']">
                {{ form.seoDescription.length }}/160
              </span>
            </div>
            <textarea
              id="seo-desc"
              v-model="form.seoDescription"
              rows="3"
              placeholder="Lộ trình 8 tuần cho bố mẹ không giỏi tiếng Anh vẫn dạy con 4–10 tuổi..."
              class="border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl p-3 text-[15px] outline-none resize-y transition-colors"
            ></textarea>
            <div class="h-1.5 rounded-full bg-[#ECE7DE] overflow-hidden">
              <div
                class="h-full transition-all duration-300"
                :style="{
                  width: Math.min(100, Math.round((form.seoDescription.length / 160) * 100)) + '%',
                  backgroundColor: form.seoDescription.length > 160 ? '#B42318' : form.seoDescription.length >= 110 ? '#1E7A47' : '#E8873A'
                }"
              ></div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- OG Image -->
            <div class="flex flex-col gap-1.5">
              <span class="font-medium text-[15px]">Ảnh chia sẻ (OG) 1200×630</span>
              <div class="h-[100px] border-2 border-dashed border-[#C9C2B6] rounded-xl bg-[#FAF7F2] flex items-center justify-center gap-2 text-[#4C5A60] text-[14px] cursor-pointer hover:bg-[#F3EFE8] transition-colors" @click="promptChangeImage">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B6E6E" stroke-width="2">
                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path>
                </svg>
                <span>{{ form.image ? 'Dùng chung với ảnh bìa' : 'Tải ảnh SEO lên' }}</span>
              </div>
            </div>

            <!-- Keyword -->
            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              Từ khóa chính
              <input
                v-model="mainKeyword"
                type="text"
                placeholder="mẹ dạy con tiếng anh"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
              />
              <span class="text-[13px] font-normal text-[#4C5A60]">
                Nên có trong tiêu đề SEO, slug và đoạn mô tả.
              </span>
            </label>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#EFEBE4] pt-4">
            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              Mô tả ảnh (alt) cho ảnh bìa
              <input
                v-model="imageAlt"
                type="text"
                placeholder="Mẹ đọc truyện tiếng Anh cho con"
                class="h-12 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3.5 text-[15px] outline-none transition-colors"
              />
              <span class="text-[13px] font-normal text-[#4C5A60]">Giúp Google Hình ảnh hiểu nội dung ảnh.</span>
            </label>

            <label class="flex flex-col gap-1.5 font-medium text-[15px]">
              URL chuẩn (canonical)
              <input
                type="text"
                readonly
                :value="canonicalUrl"
                class="h-12 border-[1.5px] border-[#E5E0D7] rounded-xl px-3.5 text-[14px] bg-[#FAF7F2] text-[#4C5A60] outline-none"
              />
              <span class="text-[13px] font-normal text-[#4C5A60]">Tự động theo slug – tránh trùng lặp nội dung.</span>
            </label>
          </div>

          <div class="flex flex-col gap-2 pt-2">
            <label class="flex gap-2.5 items-center text-[15px] cursor-pointer">
              <input type="checkbox" checked class="w-5 h-5 accent-[#0B6E6E]" />
              <span>Cho phép Google lập chỉ mục trang này (index, follow)</span>
            </label>
            <label class="flex gap-2.5 items-center text-[15px] cursor-pointer">
              <input type="checkbox" checked class="w-5 h-5 accent-[#0B6E6E]" />
              <span>Đưa vào sitemap.xml</span>
            </label>
            <label class="flex gap-2.5 items-center text-[15px] cursor-pointer">
              <input type="checkbox" checked class="w-5 h-5 accent-[#0B6E6E]" />
              <span>Tạo dữ liệu có cấu trúc (Schema) Course + FAQ tự động</span>
            </label>
          </div>

          <details class="border border-[#E5E0D7] rounded-xl overflow-hidden mt-1">
            <summary class="p-3.5 font-semibold text-[15px] cursor-pointer bg-[#FAF7F2] select-none hover:bg-[#F3EFE8] transition-colors">
              Xem mã Schema (JSON-LD) được tạo
            </summary>
            <pre class="m-0 p-4 bg-[#1D2A2E] text-[#D5E8E4] text-[13px] font-mono leading-relaxed overflow-x-auto whitespace-pre">{{ generatedSchemaJson }}</pre>
          </details>
        </section>
      </form>

      <!-- Right Column: Sticky Sidebar Actions & Live Preview -->
      <div class="flex-[1_1_320px] w-full lg:w-auto min-w-0 flex flex-col gap-4 lg:sticky lg:top-6">
        <!-- Publish Action Card -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-5 flex flex-col gap-3.5 shadow-sm">
          <h2 class="m-0 text-[17px] font-semibold text-[#1D2A2E]">Xuất bản</h2>

          <label class="flex flex-col gap-1.5 font-medium text-[15px]">
            Trạng thái
            <select
              v-model="form.status"
              class="h-11 border-[1.5px] border-[#D8D2C7] focus:border-[#0B6E6E] rounded-xl px-3 text-[15px] bg-white outline-none transition-colors"
            >
              <option value="PUBLISHED">Đang bán</option>
              <option value="DRAFT">Nháp (ẩn khỏi website)</option>
              <option value="HIDDEN">Ngừng bán</option>
            </select>
          </label>

          <div class="rounded-xl bg-[#FAF7F2] border border-[#E5E0D7] px-3.5 py-2.5 text-[13px] text-[#4C5A60] leading-relaxed">
            Loại đang chọn:
            <strong :class="form.productType === 'EBOOK' ? 'text-[#B4531A]' : 'text-[#0B6E6E]'">{{ form.productType === 'EBOOK' ? 'Ebook / Tài liệu số' : 'Khóa học' }}</strong>.
            Hệ thống tự đồng bộ đường dẫn <code class="font-mono text-[#0B6E6E]">/{{ productRouteSegment }}/{{ form.slug || '...' }}</code> và nhãn tại trang Thanh toán.
          </div>

          <!-- Submit Button -->
          <button
            type="button"
            :disabled="isSubmitting"
            @click="handleSave"
            class="h-12 rounded-xl bg-[#0B6E6E] hover:bg-[#08585A] disabled:opacity-60 text-white font-bold text-[16px] cursor-pointer flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <svg
              v-if="isSubmitting"
              class="w-5 h-5 animate-spin text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="12" cy="12" r="10" stroke-width="4" class="opacity-25"></circle>
              <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" class="opacity-75"></path>
            </svg>
            <span>{{ isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi' }}</span>
          </button>

          <!-- Preview Link -->
          <a
            :href="previewUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="h-11 rounded-xl border-[1.5px] border-[#D8D2C7] hover:bg-[#FAF7F2] text-[#1D2A2E] font-semibold text-[15px] flex items-center justify-center transition-colors"
          >
            Xem trước trang
          </a>

          <!-- Delete Button (Only in edit mode) -->
          <button
            v-if="isEdit"
            type="button"
            @click="confirmDelete"
            class="h-10 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-[14px] cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            <span>{{ form.productType === 'EBOOK' ? 'Xóa Ebook này' : 'Xóa khóa học này' }}</span>
          </button>

          <span class="text-[13px] text-[#4C5A60] text-center pt-1">
            {{ lastSavedText }}
          </span>
        </section>

        <!-- Google SERP Live Preview -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-5 flex flex-col gap-2.5 shadow-sm">
          <h2 class="m-0 text-[17px] font-semibold text-[#1D2A2E]">Xem trước trên Google</h2>
          <div class="flex flex-col gap-1">
            <span class="text-[13px] text-[#1E7A47] break-all">
              {{ frontendHostLabel }} › {{ productRouteSegment }} › {{ form.slug || (form.productType === 'EBOOK' ? 'slug-ebook' : 'slug-khoa-hoc') }}
            </span>
            <span class="text-[18px] text-[#1A4FB5] font-normal line-clamp-2 leading-snug">
              {{ form.seoTitle || form.title || (form.productType === 'EBOOK' ? 'Tiêu đề Ebook | EngNest' : 'Tiêu đề khóa học | EngNest') }}
            </span>
            <span class="text-[14px] text-[#4C5A60] line-clamp-3 leading-relaxed">
              {{ form.seoDescription || form.description || 'Lộ trình chi tiết, nhận tài liệu trọn đời, thanh toán QR...' }}
            </span>
          </div>
        </section>

        <!-- Social Share Live Preview -->
        <section class="bg-white border border-[#E5E0D7] rounded-2xl p-5 flex flex-col gap-2.5 shadow-sm">
          <h2 class="m-0 text-[17px] font-semibold text-[#1D2A2E]">Khi chia sẻ Facebook / Zalo</h2>
          <div class="border border-[#E5E0D7] rounded-xl overflow-hidden bg-[#FAF7F2]">
            <div class="aspect-[1200/630] bg-[#E6F2F0] flex items-center justify-center overflow-hidden">
              <img
                v-if="form.image"
                :src="form.image"
                alt="OG"
                :class="form.productType === 'EBOOK' ? 'w-full h-full object-contain p-2' : 'w-full h-full object-cover'"
              />
              <span v-else class="text-[13px] text-[#3E5A5C] font-semibold">[ẢNH SEO 1200×630]</span>
            </div>
            <div class="p-3 bg-[#F4F1EB] flex flex-col gap-0.5">
              <span class="text-[11px] font-bold text-[#4C5A60] uppercase">{{ frontendHostLabel }}</span>
              <span class="text-[15px] font-semibold text-[#1D2A2E] leading-snug line-clamp-2">
                {{ form.seoTitle || form.title || 'Tiêu đề khóa học' }}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4 border border-[#E5E0D7]">
        <div class="flex items-center gap-3 text-red-600">
          <div class="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <div>
            <h3 class="m-0 text-lg font-bold text-[#1D2A2E]">Xác nhận xóa khóa học</h3>
            <span class="text-xs text-[#4C5A60]">Hành động này không thể hoàn tác</span>
          </div>
        </div>

        <div class="bg-[#FFF8F0] border border-[#F5D5B8] p-3.5 rounded-xl text-sm text-[#874314] leading-relaxed">
          <p class="m-0 font-medium">
            Bạn có chắc chắn muốn xóa khóa học: <strong>"{{ form.title }}"</strong>?
          </p>
          <p class="m-0 mt-2 text-xs text-[#6E350E]">
            Lưu ý quan trọng: Hệ thống chỉ xóa khóa học này (soft delete). Danh mục và các khóa học khác được bảo toàn nguyên vẹn.
          </p>
        </div>

        <div class="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            @click="showDeleteModal = false"
            class="px-4 py-2.5 rounded-xl border border-[#D8D2C7] hover:bg-[#FAF7F2] font-semibold text-sm cursor-pointer"
          >
            Hủy bỏ
          </button>
          <button
            type="button"
            :disabled="isDeleting"
            @click="handleDelete"
            class="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm cursor-pointer flex items-center gap-1.5"
          >
            <span v-if="isDeleting">Đang xóa...</span>
            <span v-else>Xóa khóa học</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Floating Toast Notification -->
    <transition
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="toastMessage"
        class="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#1D2A2E] text-white px-5 py-3.5 rounded-xl shadow-xl border border-[#33403F] text-sm font-medium"
      >
        <span class="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0"></span>
        <span>{{ toastMessage }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import JSZip from "jszip";
import { courseApi } from "../api/course.api";
import { getFrontendPageUrl } from "@/shared/utils";
import type { CourseCategory, CourseBenefit, CourseSection } from "../types/course.types";

const route = useRoute();
const router = useRouter();

const courseId = computed(() => (route.params.id as string) || "");
const isEdit = computed(() => Boolean(courseId.value));

const isLoading = ref(false);
const isSubmitting = ref(false);
const isDeleting = ref(false);
const showDeleteModal = ref(false);

const categories = ref<CourseCategory[]>([]);
const isManualSlug = ref(false);
const isManualSeoTitle = ref(false);
const slugError = ref("");
const mainKeyword = ref("");
const imageAlt = ref("");
const lastSavedText = ref("Chưa lưu thay đổi");

// File upload states & handlers (Tải từ laptop lên CMS)
const imageFileInput = ref<HTMLInputElement | null>(null);
const videoFileInput = ref<HTMLInputElement | null>(null);
const documentFileInput = ref<HTMLInputElement | null>(null);
const folderUploadInput = ref<HTMLInputElement | null>(null);
const isUploadingImage = ref(false);
const isUploadingVideo = ref(false);
const isUploadingDocument = ref(false);
const isMirroringDocument = ref(false);
const documentUploadStatusText = ref("");
const documentMirrorHint = ref<string | null>(null);
const documentMirrorSeverity = ref<"warning" | "error">("warning");
const lastMirroredAttemptUrl = ref("");

function triggerImageUpload() {
  imageFileInput.value?.click();
}

function triggerVideoUpload() {
  videoFileInput.value?.click();
}

function triggerDocumentUpload() {
  documentFileInput.value?.click();
}

function triggerFolderUpload() {
  const input = folderUploadInput.value as (HTMLInputElement & { webkitdirectory?: boolean }) | null;
  if (!input) return;
  input.webkitdirectory = true;
  input.click();
}

async function onDocumentFileSelected(e: Event) {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  isUploadingDocument.value = true;
  documentMirrorHint.value = null;
  documentUploadStatusText.value = `Đang tải "${file.name}" lên Cloudflare R2...`;
  showToast(`Đang tải "${file.name}" lên Cloudflare R2...`);
  try {
    const res = await courseApi.uploadDocument(file, (pct) => {
      documentUploadStatusText.value = `Đang tải lên Cloudflare R2 (${pct}%)...`;
    });
    form.resourceLink = res.url;
    lastMirroredAttemptUrl.value = res.url;
    showToast("Đã tải tệp tài liệu lên Cloudflare R2 thành công!");
  } catch (err: any) {
    console.error("Upload document error:", err);
    const msg = err?.response?.data?.message || "Không thể tải tệp lên Cloudflare R2. Kiểm tra định dạng hoặc dung lượng (tối đa 200MB).";
    showToast(msg);
  } finally {
    isUploadingDocument.value = false;
    documentUploadStatusText.value = "";
    target.value = "";
  }
}

async function onFolderSelected(e: Event) {
  const target = e.target as HTMLInputElement;
  const rawFiles = Array.from(target.files || []).filter((file) => {
    const name = file.name.toLowerCase();
    return name !== ".ds_store" && name !== "thumbs.db";
  });
  if (rawFiles.length === 0) {
    target.value = "";
    return;
  }

  const totalRawBytes = rawFiles.reduce((acc, f) => acc + f.size, 0);
  if (totalRawBytes > 250 * 1024 * 1024) {
    showToast("Tổng dung lượng thư mục quá lớn (>250MB). Vui lòng chia nhỏ hoặc bỏ bớt video nặng.");
    target.value = "";
    return;
  }

  isUploadingDocument.value = true;
  documentMirrorHint.value = null;
  documentUploadStatusText.value = `Đang nén ${rawFiles.length} tệp thành .zip...`;
  showToast(`Đang nén ${rawFiles.length} tệp trong thư mục thành .zip...`);

  try {
    const zip = new JSZip();
    let rootFolderName = "";
    for (const file of rawFiles) {
      const relPath = (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name;
      if (!rootFolderName && relPath.includes("/")) {
        rootFolderName = relPath.split("/")[0] || "";
      }
      zip.file(relPath, file);
    }

    const zipBlob = await zip.generateAsync(
      {
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      },
      (meta) => {
        documentUploadStatusText.value = `Đang nén ZIP (${Math.round(meta.percent)}%)...`;
      },
    );

    if (zipBlob.size > 200 * 1024 * 1024) {
      showToast("File .zip sau khi nén vượt quá 200MB. Vui lòng giảm dung lượng tệp.");
      return;
    }

    const rawBaseName = (form.slug || rootFolderName || "tai-lieu-engnest")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const zipFile = new File([zipBlob], `${rawBaseName || "tai-lieu-engnest"}.zip`, {
      type: "application/zip",
    });

    documentUploadStatusText.value = "Đang đẩy file .zip lên Cloudflare R2...";
    const res = await courseApi.uploadDocument(zipFile, (pct) => {
      documentUploadStatusText.value = `Đang đẩy .zip lên Cloudflare R2 (${pct}%)...`;
    });
    form.resourceLink = res.url;
    lastMirroredAttemptUrl.value = res.url;
    showToast(`Đã nén xong thư mục (${rawFiles.length} tệp) và đẩy lên Cloudflare R2 thành công!`);
  } catch (err: any) {
    console.error("Folder zip/upload error:", err);
    const msg = err?.response?.data?.message || "Không thể nén và tải thư mục lên Cloudflare R2. Vui lòng thử lại.";
    showToast(msg);
  } finally {
    isUploadingDocument.value = false;
    documentUploadStatusText.value = "";
    target.value = "";
  }
}

async function onImageFileSelected(e: Event) {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  isUploadingImage.value = true;
  showToast(`Đang tải ảnh "${file.name}" lên máy chủ...`);
  try {
    const res = await courseApi.uploadImage(file);
    form.image = res.url;
    showToast(`Đã tải ảnh lên thành công từ máy tính!`);
  } catch (err) {
    console.error("Upload image error:", err);
    showToast("Không thể tải ảnh lên. Vui lòng thử lại.");
  } finally {
    isUploadingImage.value = false;
    target.value = "";
  }
}

async function onVideoFileSelected(e: Event) {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  isUploadingVideo.value = true;
  showToast(`Đang tải video "${file.name}" lên máy chủ... Vui lòng đợi.`);
  try {
    const res = await courseApi.uploadVideo(file);
    form.videoUrl = res.url;
    showToast(`Đã tải video từ laptop lên thành công!`);
  } catch (err) {
    console.error("Upload video error:", err);
    showToast("Không thể tải video lên. Vui lòng kiểm tra dung lượng (tối đa 200MB) hoặc định dạng file (.mp4, .webm).");
  } finally {
    isUploadingVideo.value = false;
    target.value = "";
  }
}

// Toast
const toastMessage = ref<string | null>(null);
let toastTimer: ReturnType<typeof setTimeout> | null = null;
function showToast(msg: string) {
  toastMessage.value = msg;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMessage.value = null;
  }, 2800);
}

// Form state (Mặc định ưu tiên EBOOK khi tạo mới)
const form = reactive({
  id: "",
  productType: "EBOOK" as "EBOOK" | "COURSE",
  title: "",
  slug: "",
  categoryId: "communication",
  tagBadge: "",
  duration: "",
  description: "",
  price: 0,
  originalPrice: 0,
  image: "",
  videoUrl: "",
  resourceLink: "https://pub-7882fb2772604ee8b8c80f6aa7e66d0a.r2.dev/documents/engnest-tieng-anh-giao-tiep-co-ban.pdf",
  status: "DRAFT",
  isFeatured: false,
  seoTitle: "",
  seoDescription: "",
});

const isResourceLinkFolder = computed(() => {
  const raw = (form.resourceLink || "").trim().toLowerCase();
  if (!raw) return false;
  return (
    (raw.includes("drive.google.com") &&
      (raw.includes("/folders/") || raw.includes("/folderview"))) ||
    raw.includes("dropbox.com/sh/") ||
    raw.includes("1drv.ms/f/")
  );
});

const canManualMirrorToR2 = computed(() => {
  const raw = (form.resourceLink || "").trim();
  if (!raw) return false;
  if (!/^https?:\/\//i.test(raw)) return false;
  if (raw.includes(".r2.dev/") || raw.includes("/uploads/")) return false;
  return true;
});

async function mirrorExternalLinkToR2(isManual = false, silentToast = false) {
  const raw = (form.resourceLink || "").trim();
  const isCheckableExternalUrl =
    Boolean(raw) &&
    /^https?:\/\//i.test(raw) &&
    !raw.includes(".r2.dev/") &&
    !raw.includes("/uploads/");

  if (!isCheckableExternalUrl || (isManual && !canManualMirrorToR2.value)) {
    documentMirrorHint.value = null;
    documentMirrorSeverity.value = "warning";
    return;
  }
  if (
    !isManual &&
    raw === lastMirroredAttemptUrl.value &&
    documentMirrorSeverity.value !== "error"
  ) {
    return;
  }

  lastMirroredAttemptUrl.value = raw;
  isMirroringDocument.value = true;
  documentMirrorHint.value = null;
  documentMirrorSeverity.value = "warning";
  if (isManual && !silentToast) {
    showToast(
      isResourceLinkFolder.value
        ? "Đang đọc & nén thư mục Google Drive lên Cloudflare R2..."
        : "Đang tải tệp từ đường dẫn về Cloudflare R2...",
    );
  }

  try {
    const res = await courseApi.mirrorDocumentFromUrl(raw);
    if (res.mirrored && res.url) {
      form.resourceLink = res.url;
      lastMirroredAttemptUrl.value = res.url;
      documentMirrorHint.value = null;
      documentMirrorSeverity.value = "warning";
      if (!silentToast) {
        showToast("Đã tự động lưu tài liệu về Cloudflare R2 thành công!");
      }
    } else if (res.isFolder) {
      if (res.isRestricted && res.reason) {
        documentMirrorHint.value = res.reason;
        documentMirrorSeverity.value = "error";
        if (!silentToast) showToast(res.reason);
      } else if (res.reason && isManual) {
        documentMirrorHint.value = res.reason;
        documentMirrorSeverity.value = "warning";
        if (!silentToast) showToast(res.reason);
      }
    } else if (res.reason) {
      documentMirrorHint.value = res.reason;
      documentMirrorSeverity.value = res.isRestricted ? "error" : "warning";
      if (!silentToast && (isManual || res.isRestricted)) {
        showToast(res.reason);
      }
    }
  } catch (err: any) {
    const msg =
      err?.response?.data?.message ||
      "⚠️ Cảnh báo: Link này sau khi khách thanh toán xong có thể KHÔNG tải được. Vui lòng kiểm tra lại link hoặc tải tệp lên Cloudflare R2.";
    documentMirrorHint.value = msg;
    documentMirrorSeverity.value = "error";
    if (isManual && !silentToast) showToast(msg);
  } finally {
    isMirroringDocument.value = false;
  }
}

function onResourceLinkBlur() {
  mirrorExternalLinkToR2(false);
}

const filteredCategories = computed(() => {
  const targetType = form.productType;
  const matched = categories.value.filter((cat) => {
    const scope = String(cat.product_scope || "BOTH").toUpperCase();
    return scope === "BOTH" || scope === targetType || cat.id === form.categoryId;
  });
  return matched.length > 0 ? matched : categories.value;
});

function selectProductType(nextType: "EBOOK" | "COURSE") {
  form.productType = nextType;
  const validForType = categories.value.filter((cat) => {
    const scope = String(cat.product_scope || "BOTH").toUpperCase();
    return scope === "BOTH" || scope === nextType;
  });
  if (
    validForType.length > 0 &&
    !validForType.some((cat) => cat.id === form.categoryId)
  ) {
    form.categoryId = validForType[0]?.id || form.categoryId;
  }
}

// Email delivery template
const emailSubject = ref("[EngNest] Khóa học {ten_khoa_hoc} của bạn đã sẵn sàng");
const emailBody = ref(
`Chào {ho_ten},

Cảm ơn bạn đã mua “{ten_khoa_hoc}” (mã đơn {ma_don}).
Bấm vào nút dưới đây để mở toàn bộ video và tài liệu:
[Mở khóa học] → {link_drive}

Mẹo: lưu email này lại để học lâu dài. Cần hỗ trợ, liên hệ hotline hỗ trợ.`
);

// Dynamic benefits
const benefits = ref<CourseBenefit[]>([
  { id: "b1", title: "" },
]);

function addBenefit() {
  benefits.value.push({ id: `b-${Date.now()}`, title: "" });
}
function removeBenefit(index: number) {
  benefits.value.splice(index, 1);
}

// Dynamic curriculum sections (mặc định rỗng để quản trị viên tự thêm hoặc để trống, không tự nhồi giáo trình mẫu cũ)
const sections = ref<CourseSection[]>([]);

function addSection() {
  const isEbook = form.productType === "EBOOK";
  const idx = sections.value.length + 1;
  sections.value.push({
    id: `sec-${Date.now()}`,
    title: isEbook ? `Chương ${idx}: ` : `Phần ${idx}: `,
    lessons: [
      {
        id: `l-${Date.now()}`,
        title: isEbook ? "Nội dung chính 1" : "Bài 1: Giới thiệu",
        type: isEbook ? "PDF" : "Video",
        duration: isEbook ? "PDF" : "10:00",
      },
    ],
  });
}
function removeSection(index: number) {
  sections.value.splice(index, 1);
}
function clearAllSections() {
  sections.value = [];
}
function addLesson(sec: CourseSection) {
  const isEbook = form.productType === "EBOOK";
  sec.lessons.push({
    id: `l-${Date.now()}`,
    title: isEbook ? `Mục ${sec.lessons.length + 1}: ` : `Bài ${sec.lessons.length + 1}: `,
    type: isEbook ? "PDF" : "Video",
    duration: isEbook ? "PDF" : "10:00",
  });
}
function removeLesson(sec: CourseSection, lIndex: number) {
  sec.lessons.splice(lIndex, 1);
}

// Dynamic FAQs
const faqs = ref<{ question: string; answer: string }[]>([
  {
    question: "",
    answer: "",
  },
]);

function addFaq() {
  faqs.value.push({ question: "", answer: "" });
}
function removeFaq(index: number) {
  faqs.value.splice(index, 1);
}

// Calculations
const savingsAmount = computed(() => {
  if (form.originalPrice && form.price && form.originalPrice > form.price) {
    return form.originalPrice - form.price;
  }
  return 0;
});

const productRouteSegment = computed(() =>
  form.productType === "EBOOK" ? "ebook" : "khoa-hoc",
);

const frontendHostLabel = "engnest.vn";

const canonicalUrl = computed(() => {
  return `https://${frontendHostLabel}/${productRouteSegment.value}/${form.slug || ""}`;
});

const previewUrl = computed(() => {
  return getFrontendPageUrl(`/${productRouteSegment.value}/${form.slug || ""}`);
});

function formatVND(val: number): string {
  if (!val || isNaN(val)) return "0đ";
  return new Intl.NumberFormat("vi-VN").format(val) + "đ";
}

function onTitleInput() {
  if (!isManualSlug.value) {
    form.slug = generateSlug(form.title);
  }
  if (!isManualSeoTitle.value) {
    form.seoTitle = form.title ? form.title : "";
  }
}

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function promptChangeImage() {
  const current = form.image || "";
  const next = prompt("Nhập đường dẫn URL ảnh bìa khóa học:", current);
  if (next !== null && next.trim()) {
    const trimmed = next.trim();
    if (/^(javascript:|data:|file:|blob:)/i.test(trimmed)) {
      alert("Cảnh báo bảo mật: Không được nhập link chứa mã script độc hại (javascript:, data:, file:)!");
      return;
    }
    form.image = trimmed;
  }
}

function insertTag(tag: string) {
  emailBody.value += ` ${tag}`;
}

function sendTestEmail() {
  showToast("Đã gửi email thử nghiệm mẫu đến địa chỉ admin@engnest.vn!");
}

// Schema JSON-LD preview
const generatedSchemaJson = computed(() => {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: form.title || "Tên khóa học",
      description: form.description || form.seoDescription,
      provider: {
        "@type": "Organization",
        name: "EngNest",
        sameAs: "https://engnest.vn",
      },
      offers: {
        "@type": "Offer",
        price: form.price,
        priceCurrency: "VND",
        availability: "https://schema.org/InStock",
      },
    },
    null,
    2
  );
});

// Load Course Data for Editing
async function loadCourse() {
  documentMirrorHint.value = null;
  documentMirrorSeverity.value = "warning";
  lastMirroredAttemptUrl.value = "";

  if (!isEdit.value) {
    // Khởi tạo form rỗng mặc định ở trạng thái Nháp & ưu tiên EBOOK
    form.productType = "EBOOK";
    form.title = "";
    form.slug = "";
    form.tagBadge = "";
    form.duration = "";
    form.price = 0;
    form.originalPrice = 0;
    form.image = "";
    form.videoUrl = "";
    form.resourceLink = "https://pub-7882fb2772604ee8b8c80f6aa7e66d0a.r2.dev/documents/engnest-tieng-anh-giao-tiep-co-ban.pdf";
    form.status = "DRAFT";
    form.seoTitle = "";
    form.seoDescription = "";
    form.description = "";
    sections.value = [];
    return;
  }

  isLoading.value = true;
  try {
    const data = await courseApi.getCourseById(courseId.value);
    isManualSlug.value = true;
    isManualSeoTitle.value = true;
    if (data) {
      form.id = data.id;
      form.productType =
        String(data.productType || data.product_type || "COURSE").toUpperCase() === "EBOOK"
          ? "EBOOK"
          : "COURSE";
      form.title = data.title || data.name || "";
      form.slug = data.slug || "";
      form.categoryId = data.categoryId || data.category_id || "communication";
      form.tagBadge = data.tagBadge || data.tag_badge || "";
      form.duration = data.duration || "";
      form.description = data.description || "";
      form.price = data.price || 0;
      form.originalPrice = data.originalPrice || data.original_price || data.price;
      form.image = data.image || data.thumbnail || "";
      form.videoUrl = data.videoUrl || data.video_url || "";
      form.resourceLink = data.resourceLink || data.resource_link || "https://pub-7882fb2772604ee8b8c80f6aa7e66d0a.r2.dev/documents/engnest-tieng-anh-giao-tiep-co-ban.pdf";
      form.status = String(data.status || "PUBLISHED").toUpperCase();
      form.isFeatured = Boolean(data.isFeatured);
      form.seoTitle = data.seoTitle || data.seo_title || data.title || "";
      form.seoDescription = data.seoDescription || data.seo_description || data.description || "";

      // Benefits
      if (Array.isArray(data.benefits) && data.benefits.length > 0) {
        benefits.value = data.benefits.map((b: any, idx: number) => ({
          id: b.id || `b-${idx}`,
          title: typeof b === "string" ? b : b.title || "",
          description: b.description || "",
        }));
      }

      // Curriculum (tôn trọng đúng dữ liệu trong DB, kể cả khi rỗng [])
      if (data.curriculum?.sections && Array.isArray(data.curriculum.sections) && data.curriculum.sections.length > 0) {
        sections.value = data.curriculum.sections.map((s: any) => ({
          ...s,
          lessons: Array.isArray(s.lessons) ? s.lessons.map((l: any) => ({
            ...l,
            type: l.type || (l.badgeText?.toLowerCase().includes("pdf") || l.title?.toLowerCase().includes("pdf") ? "PDF" : l.badgeText?.toLowerCase().includes("audio") ? "Audio" : "Video"),
            duration: l.duration || (form.productType === "EBOOK" ? "PDF" : "10:00")
          })) : []
        }));
      } else {
        sections.value = [];
      }

      // FAQs
      if (Array.isArray(data.faqs) && data.faqs.length > 0) {
        faqs.value = data.faqs;
      }

      lastSavedText.value = "Đã nạp dữ liệu từ hệ thống";

      if (canManualMirrorToR2.value) {
        void mirrorExternalLinkToR2(false, true);
      }
    }
  } catch (err) {
    console.error("Không thể tải thông tin khóa học:", err);
    showToast("Không thể tải dữ liệu khóa học. Vui lòng kiểm tra lại.");
  } finally {
    isLoading.value = false;
  }
}

// Save (Create or Update)
async function handleSave() {
  slugError.value = "";
  if (!form.title.trim()) {
    showToast("Vui lòng nhập tên khóa học.");
    return;
  }
  const cleanSlug = form.slug.trim().toLowerCase();
  if (!cleanSlug) {
    showToast("Vui lòng nhập đường dẫn slug.");
    return;
  }
  const RESERVED_COURSE_SLUGS = new Set([
    "admin", "api", "checkout", "payment", "payments", "policies", "policy",
    "chinh-sach", "khoa-hoc", "ebook", "ebooks", "ebook-khoa-hoc", "courses", "orders", "leads", "coupons", "auth",
    "login", "register", "dang-ky", "dashboard", "settings", "danh-gia", "loi-ich",
    "giao-tai-lieu-so", "chinh-sach-thanh-toan", "chinh-sach-bao-mat", "dieu-khoan-su-dung",
    "uploads", "sitemap", "robots", "categories"
  ]);
  if (RESERVED_COURSE_SLUGS.has(cleanSlug)) {
    showToast(`Đường dẫn "${cleanSlug}" trùng với route hệ thống được bảo lưu. Vui lòng chọn slug khác.`);
    return;
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    showToast("Đường dẫn (slug) chỉ được chứa chữ thường không dấu, số và dấu gạch nối.");
    return;
  }
  if (!form.resourceLink.trim()) {
    showToast("Vui lòng nhập link Google Drive tài liệu (bàn giao tự động).");
    return;
  }

  // BẢO VỆ AN TOÀN: Chặn link ảnh & video độc hại phía CMS Client
  const isDangerousUrl = (u: string) => /^(javascript:|data:|file:|blob:)/i.test((u || "").trim());
  if (isDangerousUrl(form.image)) {
    showToast("Ảnh bìa chứa giao thức độc hại (javascript:, data:, file:)! Bị từ chối.");
    return;
  }
  if (isDangerousUrl(form.videoUrl)) {
    showToast("Video bài giảng chứa giao thức độc hại (javascript:, data:, file:)! Bị từ chối.");
    return;
  }
  if (isDangerousUrl(form.resourceLink)) {
    showToast("Link tài liệu chứa giao thức không an toàn!");
    return;
  }

  if (canManualMirrorToR2.value || isResourceLinkFolder.value) {
    await mirrorExternalLinkToR2(false);
  }

  isSubmitting.value = true;
  try {
    const payload = {
      ...form,
      benefits: benefits.value,
      curriculum: {
        summary: form.tagBadge,
        sections: sections.value,
      },
      faqs: faqs.value,
    };

    const productLabel = form.productType === "EBOOK" ? "Ebook" : "khóa học";
    if (isEdit.value) {
      await courseApi.updateCourse(courseId.value, payload);
      lastSavedText.value = `Lưu lần cuối: ${new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}`;
      showToast(`Đã lưu thay đổi ${productLabel} "${form.title}" thành công!`);
    } else {
      await courseApi.createCourse(payload);
      showToast(`Đã tạo ${productLabel} mới "${form.title}" thành công!`);
      // Redirect to courses list or edit mode
      setTimeout(() => {
        router.push("/courses");
      }, 1000);
    }
  } catch (err) {
    console.error("Lỗi khi lưu khóa học:", err);
    const errorMsg =
      (err as any)?.response?.data?.message ||
      (err as any)?.message ||
      "Đã xảy ra lỗi khi lưu thông tin khóa học. Vui lòng thử lại.";
    showToast(errorMsg);
    if (
      typeof errorMsg === "string" &&
      (errorMsg.toLowerCase().includes("slug") ||
        errorMsg.includes("đường dẫn") ||
        errorMsg.includes("Đường dẫn"))
    ) {
      slugError.value = errorMsg;
      const el = document.getElementById("slug");
      if (el) {
        el.focus();
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  } finally {
    isSubmitting.value = false;
  }
}

// Delete action
function confirmDelete() {
  showDeleteModal.value = true;
}

async function handleDelete() {
  isDeleting.value = true;
  try {
    await courseApi.deleteCourse(courseId.value);
    showDeleteModal.value = false;
    showToast(`Đã xóa khóa học thành công. Danh mục không bị ảnh hưởng.`);
    setTimeout(() => {
      router.push("/courses");
    }, 1200);
  } catch (err) {
    console.error("Lỗi khi xóa khóa học:", err);
    showToast("Không thể xóa khóa học. Vui lòng thử lại.");
  } finally {
    isDeleting.value = false;
  }
}

onMounted(async () => {
  // Load categories
  try {
    categories.value = await courseApi.getCategories();
  } catch (e) {
    console.warn("Could not load categories", e);
  }

  // Load course details
  await loadCourse();
});
</script>
