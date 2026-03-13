"use client";

import { useDispatch, useSelector } from "react-redux";
import { DataTable } from "./components/data-table";
import { useEffect, useState } from "react";
import { AppDispatch, RootState } from "@/lib/store";
import { fetchReportsUsers, fetchReportsCourses } from "@/lib/slices/reportsSlice";
import { Button } from "@/components/ui/button";

export default function Reports() {
  const dispatch = useDispatch<AppDispatch>();

  const { users, courses, loading } = useSelector(
    (state: RootState) => state.reports
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // toggle state
  const [reportType, setReportType] = useState<"users" | "courses">("users");

  const paginationData = {
    currentPage,
    itemsPerPage: pageSize,
    totalPages: 1,
    setCurrentPage: (page: number) => setCurrentPage(page),
    setPageSize: (size: number) => {
      setPageSize(size);
      setCurrentPage(1);
    },
  };

  // API call when toggle changes
  useEffect(() => {
    if (reportType === "users") {
      dispatch(fetchReportsUsers({ page: currentPage, limit: pageSize }));
    } else {
      dispatch(fetchReportsCourses({ page: currentPage, limit: pageSize }));
    }
  }, [dispatch, reportType, currentPage, pageSize]);

  return (
    <div className="p-4">

      <h1 className="text-xl font-semibold mb-4">Reports</h1>

      {/* Toggle Buttons */}
      <div className="flex gap-2 mb-4">
        <Button
          variant={reportType === "users" ? "default" : "outline"}
          onClick={() => setReportType("users")}
        >
          Users Reports
        </Button>

        <Button
          variant={reportType === "courses" ? "default" : "outline"}
          onClick={() => setReportType("courses")}
        >
          Courses Reports
        </Button>
      </div>

      {/* Table */}
      <DataTable
        reports={reportType === "users" ? users : courses}
        pagination={paginationData}
        loading={loading}
        type={reportType}
      />

    </div>
  );
}