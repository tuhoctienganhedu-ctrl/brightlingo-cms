import { apiService } from "@shared/services";
import type {
  SystemSettings,
  HomepageSectionConfig,
  BannerItemConfig,
  Redirect301Item,
} from "../types/settings.types";
import {
  DEFAULT_FAQ_LIST,
  DEFAULT_LANDING_CONTENT,
  mergeHomepageSections,
  mergeLandingContent,
} from "../data/landing-content.defaults";

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSectionConfig[] = [
  {
    id: "announcement",
    order: 1,
    name: "Thanh thông báo",
    description: "Dải chữ trên cùng – khuyến mãi, tin mới",
    enabled: true,
  },
  {
    id: "hero",
    order: 2,
    name: "Banner chính (Hero)",
    description: "Ảnh bìa Ebook + tiêu đề + nút CTA + quà tặng",
    enabled: true,
  },
  {
    id: "pain_causes",
    order: 3,
    name: "Nỗi đau & 3 nguyên nhân",
    description: "6 nỗi đau người học, 3 nguyên nhân gốc rễ & trích dẫn",
    enabled: true,
  },
  {
    id: "connected_speech",
    order: 4,
    name: "Demo tiếng Anh thật",
    description: "Tương tác so sánh sách giáo khoa và người bản xứ nói",
    enabled: true,
  },
  {
    id: "author_feedback",
    order: 5,
    name: "Tác giả & Phản hồi người đọc",
    description: "Câu chuyện Trịnh Nhung & ảnh chụp tin nhắn học viên",
    enabled: true,
  },
  {
    id: "roadmap_audience",
    order: 6,
    name: "Lộ trình, Một ngày & Đối tượng",
    description: "Lộ trình 3 giai đoạn, đường cong học tập, Sáng/Chiều/Tối",
    enabled: true,
  },
  {
    id: "book_content_gifts",
    order: 7,
    name: "12 chương, Đọc thử & Quà tặng",
    description: "Mục lục 12 chương, đọc thử Chương 1, 2 quà tặng & trọn bộ",
    enabled: true,
  },
  {
    id: "courses",
    order: 8,
    name: "Danh sách Ebook & Khóa học",
    description: "Hiển thị danh sách có bộ lọc Ebook / Khóa học từ menu Ebook & Khóa học",
    enabled: true,
  },
  {
    id: "how_to_buy",
    order: 9,
    name: "Mua Ebook & Khóa học 3 bước",
    description: "Hướng dẫn thanh toán VietQR tự động",
    enabled: true,
  },
  {
    id: "community",
    order: 10,
    name: "Cộng đồng cùng học",
    description: "Ảnh, link nhóm Facebook, số thành viên",
    enabled: true,
  },
  {
    id: "blog",
    order: 11,
    name: "Góc chia sẻ (Bài viết)",
    description: "Mở ở giai đoạn 2",
    enabled: false,
    phase2: true,
  },
  {
    id: "faq",
    order: 12,
    name: "Hỏi đáp & Chính sách",
    description: "Lấy từ menu Chính sách & Hỏi đáp",
    enabled: true,
  },
  {
    id: "consultation",
    order: 13,
    name: "CTA cuối & Form tư vấn",
    description: "Gửi về menu Yêu cầu tư vấn",
    enabled: true,
  },
];

export const DEFAULT_BANNERS: BannerItemConfig[] = [
  {
    id: "banner-hero-main",
    name: "Hero chính",
    dimensions: "1440×720 · 780×960",
    position: "home_hero",
    positionLabel: "Trang chủ › Đầu trang",
    priority: 1,
    startDate: "",
    endDate: "",
    status: "active",
    desktopImage: "",
    mobileImage: "",
    altText: "Bìa ebook Tôi tự học tiếng Anh của Trịnh Nhung",
    title:
      "Học tiếng Anh bao năm vẫn chưa dám mở miệng? – Không phải bạn thiếu năng khiếu.",
    subtitle:
      "Chỉ là chưa ai chỉ bạn cách tự tạo ra môi trường tiếng Anh ngay trong ngày thường của mình. “Tôi tự học tiếng Anh” là lộ trình 6 tháng, mỗi ngày ít nhất 30 phút, của một người mẹ 3 con từng học một mình ở Việt Nam, khi xung quanh không có ai nói tiếng Anh.",
    badgeText: "Ebook + 2 quà tặng + cộng đồng cùng học",
    ctaText: "Nhận ebook + quà tặng · 199.000đ",
    ctaLink: "/#khoa-hoc-noi-bat",
    openInNewTab: false,
  },
  {
    id: "banner-hero-tet",
    name: "Hero Tết (dự phòng)",
    dimensions: "1440×720 · 780×960",
    position: "home_hero",
    positionLabel: "Trang chủ › Đầu trang",
    priority: 2,
    startDate: "2026-01-20",
    endDate: "2026-02-10",
    status: "scheduled",
    desktopImage: "",
    mobileImage: "",
    altText: "Đón Tết học tiếng Anh cùng con tại nhà",
    title: "Khai xuân học tiếng Anh – Ưu đãi đầu năm cho mẹ và bé",
    subtitle:
      "Tặng thêm bộ thẻ từ vựng Tết song ngữ PDF khi đăng ký trong dịp Tết.",
    badgeText: "Ưu đãi Tết",
    ctaText: "Xem Ebook & Khóa học",
    ctaLink: "/#khoa-hoc-noi-bat",
    openInNewTab: false,
  },
  {
    id: "banner-announcement",
    name: "Thông báo khuyến mãi",
    dimensions: "Chữ + link",
    position: "announcement_bar",
    positionLabel: "Mọi trang › Thanh thông báo",
    priority: 1,
    startDate: "2026-10-15",
    endDate: "2026-10-31",
    status: "active",
    desktopImage: "",
    mobileImage: "",
    altText: "Thông báo khuyến mãi",
    title:
      "Ưu đãi đặc biệt: Nhận Ebook Tôi tự học tiếng Anh + 2 quà tặng kèm qua Email ngay sau khi thanh toán QR!",
    ctaText: "Xem Ebook & Khóa học",
    ctaLink: "/#khoa-hoc-noi-bat",
    openInNewTab: false,
  },
  {
    id: "banner-detail-1000",
    name: "Gợi ý “1.000 câu”",
    dimensions: "1200×300",
    position: "course_detail_bottom",
    positionLabel: "Chi tiết › Dưới nội dung",
    priority: 1,
    startDate: "",
    endDate: "",
    status: "active",
    desktopImage: "",
    mobileImage: "",
    altText: "1.000 câu tiếng Anh mẹ nói với con mỗi ngày",
    title: "1.000 câu tiếng Anh giao tiếp & mẹ nói với con mỗi ngày",
    subtitle:
      "Bộ mẫu câu kèm âm thanh chuẩn bản xứ, áp dụng ngay trong sinh hoạt hằng ngày.",
    ctaText: "Xem chi tiết khóa này",
    ctaLink: "/khoa-hoc/ngu-phap-1000-mau-cau-so",
    openInNewTab: false,
  },
  {
    id: "banner-community",
    name: "Ảnh khối cộng đồng",
    dimensions: "800×600",
    position: "home_community",
    positionLabel: "Trang chủ › Cộng đồng",
    priority: 1,
    startDate: "",
    endDate: "",
    status: "active",
    desktopImage: "",
    mobileImage: "",
    altText: "Cộng đồng cùng học Tôi tự học tiếng Anh",
    badgeText: "Cộng đồng",
    title:
      "Phương pháp là tự học. Nhưng giữ được thói quen thì dễ hơn khi có người đi cùng.",
    subtitle:
      "Khi mua ebook, bạn được vào cộng đồng cùng học và thực hành các phương pháp trong sách. Bạn không phải đi qua đoạn đường cong còn phẳng một mình.",
    ctaText: "Tham gia nhóm Facebook",
    ctaLink: "https://facebook.com/groups/",
    openInNewTab: true,
  },
  {
    id: "banner-after-courses",
    name: "Banner khóa phát âm",
    dimensions: "1200×300",
    position: "home_after_courses",
    positionLabel: "Trang chủ › Sau khóa học",
    priority: 1,
    startDate: "",
    endDate: "",
    status: "inactive",
    desktopImage: "",
    mobileImage: "",
    altText: "Phát âm chuẩn từ đầu cho người lớn",
    title:
      "Phát âm chuẩn từ đầu cho người lớn – Tự tin nói chuẩn sau 30 ngày",
    subtitle:
      "Video hướng dẫn khẩu hình chi tiết kèm bài tập luyện shadowing mỗi ngày.",
    ctaText: "Tìm hiểu khóa phát âm",
    ctaLink: "/khoa-hoc/phat-am-chuan-my-shadowing",
    openInNewTab: false,
  },
];

export const DEFAULT_REDIRECTS_301: Redirect301Item[] = [
  {
    id: "red-1",
    from: "/khoa-hoc/day-con-tieng-anh",
    to: "/khoa-hoc/me-day-con-tieng-anh",
    note: "Tự tạo khi đổi slug",
  },
];

export const DEFAULT_SYSTEM_SETTINGS: SystemSettings = {
  site_name: "EngNest",
  hotline: "0989 898 989",
  support_email: "support@engnest.vn",
  working_hours: "8:00–21:00 hằng ngày",
  zalo_url: "https://zalo.me/0989898989",
  fanpage_url: "https://facebook.com/engnest.vn",
  community_group_url: "https://facebook.com/groups/daycontienganhtunhien",
  community_group_name: "Cộng đồng Tự học tiếng Anh",
  community_members: "12.000+",
  youtube_tiktok_url: "",
  company_name: "Hộ kinh doanh Giáo dục EngNest",
  tax_id: "0109876543",
  company_address: "Cầu Giấy, Hà Nội",
  homepage_sections: DEFAULT_HOMEPAGE_SECTIONS,
  banners: DEFAULT_BANNERS,
  landing_content: DEFAULT_LANDING_CONTENT,
  faqs_list: DEFAULT_FAQ_LIST,
  meta_title: "EngNest – Ebook & Khóa học tiếng Anh thực chiến",
  meta_description:
    "Ebook và khóa học tiếng Anh dạng video & PDF, mua một lần học trọn đời. Không cần tài khoản – thanh toán QR, nhận tài liệu qua email trong vài phút.",
  og_image: "",
  favicon: "/logo-tab-1.png",
  google_site_verification:
    '<meta name="google-site-verification" content="xxxxxxxx" />',
  google_analytics_id: "",
  gtm_id: "",
  facebook_pixel_id: "",
  send_purchase_event: true,
  robots_txt:
    "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /thanh-toan\n\nSitemap: https://engnest.vn/sitemap.xml",
  noindex: false,
  primary_domain: "https://engnest.vn",
  www_redirect: "non-www",
  redirects_301: DEFAULT_REDIRECTS_301,
  schema_organization: true,
  schema_course: true,
  schema_faq: true,
  schema_breadcrumb: true,
  schema_article: false,
  sitemap_last_generated: "09:12 hôm nay",
  sitemap_url_count: 6,
  missing_seo_image_count: 0,
};

interface ApiResponseWrapper<T> {
  data?: T;
}

export const settingsApi = {
  getSettings: async (): Promise<SystemSettings> => {
    try {
      const res = await apiService.get<ApiResponseWrapper<Partial<SystemSettings>> | Partial<SystemSettings>>("/admin/settings");
      const candidate =
        res && typeof res === "object" && "data" in res && res.data !== undefined
          ? res.data
          : res;
      if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
        return {
          ...DEFAULT_SYSTEM_SETTINGS,
          landing_content: mergeLandingContent(null),
        };
      }
      const raw = candidate as Partial<SystemSettings>;
      return {
        ...DEFAULT_SYSTEM_SETTINGS,
        ...raw,
        homepage_sections: mergeHomepageSections(
          raw.homepage_sections,
          DEFAULT_HOMEPAGE_SECTIONS,
        ),
        banners:
          Array.isArray(raw.banners) && raw.banners.length > 0
            ? raw.banners
            : DEFAULT_BANNERS,
        landing_content: mergeLandingContent(raw.landing_content),
        redirects_301: Array.isArray(raw.redirects_301)
          ? raw.redirects_301
          : DEFAULT_REDIRECTS_301,
      };
    } catch {
      return {
        ...DEFAULT_SYSTEM_SETTINGS,
        landing_content: mergeLandingContent(null),
      };
    }
  },

  updateSettings: async (
    data: Partial<SystemSettings>,
  ): Promise<SystemSettings> => {
    const res = await apiService.put<ApiResponseWrapper<SystemSettings> | SystemSettings>("/admin/settings", data);
    return ("data" in res && res.data ? res.data : res) as SystemSettings;
  },

  regenerateSitemap: async (): Promise<{
    success: boolean;
    sitemap_last_generated: string;
    sitemap_url_count: number;
    urls: Array<{ loc: string; lastmod: string; priority: string }>;
    xml: string;
  }> => {
    const res = await apiService.post<
      ApiResponseWrapper<{
        success: boolean;
        sitemap_last_generated: string;
        sitemap_url_count: number;
        urls: Array<{ loc: string; lastmod: string; priority: string }>;
        xml: string;
      }>
    >("/admin/seo/regenerate-sitemap", {});
    return (res?.data || res) as {
      success: boolean;
      sitemap_last_generated: string;
      sitemap_url_count: number;
      urls: Array<{ loc: string; lastmod: string; priority: string }>;
      xml: string;
    };
  },

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiService.post<ApiResponseWrapper<{ url?: string }> | { url?: string }>(
      "/upload/image",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );
    const payload = ("data" in res && res.data ? res.data : res) as {
      url?: string;
    };
    return payload?.url || "";
  },
};
