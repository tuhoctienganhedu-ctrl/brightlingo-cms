import { apiService } from "@shared/services";
import type {
  Course,
  CourseCategory,
  CategoryPayload,
} from "../types/course.types";

export const courseApi = {
  getCourses: async (params?: any): Promise<{ items: Course[]; total: number }> => {
    try {
      const res = await apiService.get("/courses", { params });
      let data = res.data;
      if (data && data.data && Array.isArray(data.data)) {
        data = data.data;
      }
      if (Array.isArray(data)) {
        return {
          items: data.map((item: any) => ({
            ...item,
            title: item.title || item.name,
            productType: String(item.productType || item.product_type || "COURSE").toUpperCase() === "EBOOK" ? "EBOOK" : "COURSE",
            buyersCount: item.buyersCount ?? item.buyers_count ?? 0,
            viewsCount: item.viewsCount ?? item.views_count ?? 0,
            status: item.status || "PUBLISHED",
            isFeatured: Boolean(item.isFeatured ?? item.is_featured),
          })),
          total: data.length,
        };
      }
      if (data && Array.isArray(data.items)) {
        return {
          items: data.items.map((item: any) => ({
            ...item,
            productType: String(item.productType || item.product_type || "COURSE").toUpperCase() === "EBOOK" ? "EBOOK" : "COURSE",
            isFeatured: Boolean(item.isFeatured ?? item.is_featured),
          })),
          total: data.total || data.items.length,
        };
      }
      return { items: [], total: 0 };
    } catch (error) {
      console.error("Unable to fetch courses from API:", error);
      throw error;
    }
  },

  getCourseById: async (id: string): Promise<Course> => {
    try {
      const res = await apiService.get(`/courses/${id}`);
      let data = res.data;
      if (data && data.data) data = data.data;
      return {
        ...data,
        title: data.title || data.name,
        productType: String(data.productType || data.product_type || "COURSE").toUpperCase() === "EBOOK" ? "EBOOK" : "COURSE",
        resourceLink: data.resourceLink || data.resource_link || "",
        seoTitle: data.seoTitle || data.seo_title || data.title,
        seoDescription: data.seoDescription || data.seo_description || data.tag_badge || "",
        tagBadge: data.tagBadge || data.tag_badge || "",
        duration: data.videoDemoDuration || data.duration || "9 giờ",
        isFeatured: Boolean(data.isFeatured ?? data.is_featured),
      };
    } catch (error) {
      console.error("Unable to fetch course:", error);
      throw error;
    }
  },

  setFeatured: async (id: string): Promise<Course> => {
    const res = await apiService.patch(`/courses/${id}/featured`);
    return res.data?.data || res.data;
  },

  createCourse: async (data: any): Promise<Course> => {
    const res = await apiService.post("/courses", data);
    return res.data?.data || res.data;
  },

  updateCourse: async (id: string, data: any): Promise<Course> => {
    const res = await apiService.put(`/courses/${id}`, data);
    return res.data?.data || res.data;
  },

  deleteCourse: async (id: string): Promise<any> => {
    const res = await apiService.delete(`/courses/${id}`);
    return res.data;
  },

  getCategories: async (options?: {
    includeHidden?: boolean;
  }): Promise<CourseCategory[]> => {
    const query = options?.includeHidden ? "?includeHidden=true" : "";
    const res = await apiService.get(`/categories${query}`);
    const payload = res.data?.data ?? res.data;
    return Array.isArray(payload) ? payload : payload?.items || [];
  },

  createCategory: async (data: CategoryPayload): Promise<CourseCategory> => {
    const res = await apiService.post("/categories", data);
    return res.data?.data ?? res.data;
  },

  updateCategory: async (
    id: string,
    data: CategoryPayload,
  ): Promise<CourseCategory> => {
    const res = await apiService.put(`/categories/${encodeURIComponent(id)}`, data);
    return res.data?.data ?? res.data;
  },

  setCategoryVisibility: async (
    id: string,
    isHidden: boolean,
  ): Promise<CourseCategory> => {
    const res = await apiService.patch(
      `/categories/${encodeURIComponent(id)}/visibility`,
      { is_hidden: isHidden },
    );
    return res.data?.data ?? res.data;
  },

  deleteCategory: async (id: string): Promise<{ success: boolean; id: string }> => {
    const res = await apiService.delete(`/categories/${encodeURIComponent(id)}`);
    return res.data?.data ?? res.data;
  },

  uploadVideo: async (file: File): Promise<{ success: boolean; url: string; filename: string }> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiService.post("/upload/video", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  uploadImage: async (file: File): Promise<{ success: boolean; url: string; filename: string }> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiService.post("/upload/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  uploadDocument: async (
    file: File,
    onProgress?: (percent: number) => void,
  ): Promise<{ success: boolean; url: string; filename: string; storage?: string }> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiService.post("/upload/document", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 300000,
      onUploadProgress: (evt) => {
        if (onProgress && evt.total) {
          onProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
    });
    return res.data;
  },

  checkResourceLink: async (
    url: string,
  ): Promise<{
    success: boolean;
    url: string;
    accessible: boolean;
    severity: "ok" | "warning" | "error";
    isFolder?: boolean;
    isRestricted?: boolean;
    warning?: string;
  }> => {
    const res = await apiService.post(
      "/upload/check-resource-link",
      { url },
      { timeout: 30000 },
    );
    return res.data;
  },
};
