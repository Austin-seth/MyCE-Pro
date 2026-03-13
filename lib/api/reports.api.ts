import { API } from "./axios";

export const getReportsUsers = async (page = 1, limit = 10) => {
  try {
    const response = await API.get("/admin/reports/users", {
      params: {
        page,
        limit,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Failed to fetch reports");
  }
};

export const getReportsCourses = async (page = 1, limit = 10) => {
  try {
    const response = await API.get("/admin/reports/courses", {
      params: {
        page,
        limit,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Failed to fetch reports");
  }
};

