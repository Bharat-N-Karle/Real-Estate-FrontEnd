'use client';

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Table, Tag, message } from "antd";
import { redirect } from "next/navigation";
import { convertTimestampToDate } from "@/utils/formatDate";

interface OrderRecord {
  id: string;
  method: string;
  amount: number;
  createDate: string;
  status: string;
}

interface ApiResponse {
  responseCode: number;
  data: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalElements: number;
    data: OrderRecord[];
  };
  message: string;
}

export default function BalanceHistory() {
  const [data, setData] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pagination, setPagination] = useState({
    current: 1, // Start from page 1
    pageSize: 5, // 5 items per page
    total: 0,
  });

  const fetchData = async (page: number, pageSize: number) => {
    if (typeof window === "undefined") return;

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      if (!token || !userId) {
        message.error("Authentication token not found");
        redirect("/login");
        return;
      }

      const response = await axios.get<ApiResponse>(
        `${process.env.NEXT_PUBLIC_API_URL_PAYMENT}/order/all?userId=${userId}&page=${page}&size=${pageSize}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.message === "Success") {
        setData(response.data.data.data);
        setPagination((prev) => ({
          ...prev,
          current: response.data.data.currentPage + 1, // Convert to 1-based index
          pageSize: response.data.data.pageSize,
          total: response.data.data.totalElements,
        }));
      } else {
        message.error(
          response.data.message || "Unable to load transaction history"
        );
      }
    } catch (error) {
      console.error("Error loading transaction history:", error);
      message.error("Error loading transaction history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(1, pagination.pageSize);
  }, [pagination.pageSize]);

  const handleTableChange = (newPagination: any) => {
    fetchData(newPagination.current, newPagination.pageSize);
  };

  const columns = [
    {
      title: "Payment Method",
      dataIndex: "method",
      key: "method",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `${amount.toLocaleString()} VND`,
    },
    {
      title: "Date",
      dataIndex: "createDate",
      key: "createDate",
      render: (timestamp: number) => convertTimestampToDate(timestamp),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          SUCCESS: "green",
          PROCESSING: "orange",
          PENDING: "blue",
          FAILED: "red",
        };

        const labelMap: Record<string, string> = {
          SUCCESS: "Successful",
          PROCESSING: "Processing",
          PENDING: "Pending",
          FAILED: "Failed",
        };

        return (
          <Tag color={colorMap[status] || "default"}>
            {labelMap[status] || status}
          </Tag>
        );
      },
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"
      loading={loading}
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        showTotal: (total, range) =>
          `${range[0]} - ${range[1]} of ${total} items`,
      }}
      onChange={handleTableChange}
    />
  );
}
