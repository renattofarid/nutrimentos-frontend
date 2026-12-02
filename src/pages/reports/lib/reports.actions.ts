import { api } from "@/lib/config";
import type {
  AccountingSalesReportParams,
  AnnualSalesReportParams,
  AnnualSalesReportResponse,
  CarLoadReportParams,
  CarLoadReportResponse,
  CommissionsReportParams,
  CommissionsReportResponse,
  CustomerAccountStatementParams,
  CustomerAccountStatementResponse,
  DeliverySheetReportParams,
  DeliverySheetReportResponse,
  DetailedPurchasesReportParams,
  DetailedSalesReportParams,
  DetailedSalesReportResponse,
  InventoryReportParams,
  InventoryReportResponse,
  KardexReportParams,
  KardexReportResponse,
  SaleBySellerReportParams,
  SaleBySellerReportResponse,
  SalesByProductReportParams,
  SalesByProductReportResponse,
  SalesBySellerMonthlyReportParams,
  SalesBySellerMonthlyReportResponse,
} from "./reports.interface";

const REPORTS_ENDPOINT = "/reports";

export async function getCustomerAccountStatement(
  params: CustomerAccountStatementParams,
): Promise<CustomerAccountStatementResponse> {
  const { data } = await api.post<CustomerAccountStatementResponse>(
    `${REPORTS_ENDPOINT}/customer-account-statement`,
    params,
  );

  return data;
}

export async function exportCustomerAccountStatement(
  params: CustomerAccountStatementParams,
  exportType: "excel" | "pdf",
): Promise<Blob> {
  const body = {
    ...params,
    export: exportType,
  };

  const { data } = await api.post<Blob>(
    `${REPORTS_ENDPOINT}/customer-account-statement`,
    body,
    {
      responseType: "blob",
    },
  );

  return data;
}

export async function getInventoryReport(
  params: InventoryReportParams,
): Promise<InventoryReportResponse> {
  const { data } = await api.get<InventoryReportResponse>("/inventory", {
    params,
  });
  return data;
}

export async function exportInventoryReport(
  params: InventoryReportParams,
): Promise<Blob> {
  const { data } = await api.get<Blob>("/inventory/export", {
    params,
    responseType: "blob",
  });
  return data;
}

export async function getKardexReport(
  params: KardexReportParams,
): Promise<KardexReportResponse> {
  const { data } = await api.get<KardexReportResponse>("/kardex", { params });
  return data;
}

export async function getSaleBySellerReport(
  params: SaleBySellerReportParams,
): Promise<SaleBySellerReportResponse> {
  const { data } = await api.get<SaleBySellerReportResponse>(
    "/reports/sales-by-seller",
    {
      params,
    },
  );
  return data;
}

export async function exportKardexReport(
  params: KardexReportParams,
): Promise<Blob> {
  const { data } = await api.get<Blob>("/kardex/export", {
    params,
    responseType: "blob",
  });
  return data;
}

export async function exportSaleBySellerReport(
  params: SaleBySellerReportParams,
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/sales-by-seller", {
    params,
    responseType: "blob",
  });
  return data;
}

export async function getDeliverySheetReport(
  params: DeliverySheetReportParams,
): Promise<DeliverySheetReportResponse> {
  const { data } = await api.get<DeliverySheetReportResponse>(
    "/reports/delivery-sheet",
    { params },
  );
  return data;
}

export async function exportDeliverySheetReport(
  params: DeliverySheetReportParams,
  format: "excel" | "pdf",
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/delivery-sheet", {
    params: { ...params, format },
    responseType: "blob",
  });
  return data;
}

export const downloadReport = async (
  endpoint: string,
  params: Record<string, any>,
  method: "get" | "post" = "post",
) => {
  try {
    const response =
      method === "get"
        ? await api.get(endpoint, { params, responseType: "blob" })
        : await api.post(endpoint, params, { responseType: "blob" });

    // Crear un enlace temporal para descargar el archivo
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Extraer el nombre del archivo del header Content-Disposition si está disponible
    const contentDisposition = response.headers["content-disposition"];
    let filename = "reporte";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(
        /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/,
      );
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1].replace(/['"]/g, "");
      }
    } else {
      // Generar nombre basado en el formato
      const extension = params.format === "pdf" ? "pdf" : "xlsx";
      filename = `reporte_${new Date().getTime()}.${extension}`;
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Liberar el objeto URL
    window.URL.revokeObjectURL(url);

    return response.data;
  } catch (error) {
    throw error;
  }
};

export async function getDetailedSalesReport(
  params: DetailedSalesReportParams,
): Promise<DetailedSalesReportResponse> {
  const { data } = await api.get<DetailedSalesReportResponse>(
    "/reports/detailed-sales",
    { params },
  );
  return data;
}

export async function exportDetailedSalesReport(
  params: DetailedSalesReportParams,
  format: "excel" | "pdf",
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/detailed-sales", {
    params: { ...params, format },
    responseType: "blob",
  });
  return data;
}

export async function exportDetailedPurchasesReport(
  params: DetailedPurchasesReportParams,
  format: "excel" | "pdf",
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/detailed-purchases", {
    params: { ...params, format },
    responseType: "blob",
  });
  return data;
}

export const fetchSelectOptions = async (endpoint: string) => {
  const response = await api.get(endpoint);
  return response.data;
};

export const fetchSearchEndpoint = async (
  endpoint: string,
  params: Record<string, any>,
) => {
  const response = await api.get(endpoint, { params });
  return response.data;
};

export async function getCommissionsReport(
  params: CommissionsReportParams,
): Promise<CommissionsReportResponse> {
  const { data } = await api.get<CommissionsReportResponse>(
    "/reports/commissions",
    { params: { selected_month: params.selected_month } },
  );
  return data;
}

export async function exportCommissionsReport(
  params: CommissionsReportParams,
): Promise<Blob> {
  const { commission_rates, ...rest } = params;
  const serialized: Record<string, any> = { ...rest };
  if (commission_rates) {
    for (const [id, rate] of Object.entries(commission_rates)) {
      serialized[`commission_rates[${id}]`] = rate;
    }
  }
  const { data } = await api.get<Blob>("/reports/commissions", {
    params: serialized,
    responseType: "blob",
  });
  return data;
}

export async function getCarLoadReport(
  params: CarLoadReportParams,
): Promise<CarLoadReportResponse> {
  const { zone_ids, ...rest } = params;
  const { data } = await api.get<CarLoadReportResponse>("/reports/car-load", {
    params: {
      ...rest,
      "zone_ids[]": zone_ids,
    },
  });
  return data;
}

export async function getSalesByProductReport(
  params: SalesByProductReportParams,
): Promise<SalesByProductReportResponse> {
  const { data } = await api.get<SalesByProductReportResponse>(
    "/reports/sales-by-product",
    { params },
  );
  return data;
}

export async function exportSalesByProductReport(
  params: SalesByProductReportParams,
  format: "excel" | "pdf",
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/sales-by-product", {
    params: { ...params, format },
    responseType: "blob",
  });
  return data;
}

export async function getAnnualSalesReport(
  params: AnnualSalesReportParams,
): Promise<AnnualSalesReportResponse> {
  const { data } = await api.get<AnnualSalesReportResponse>(
    "/reports/annual-sales",
    { params },
  );
  return data;
}

export async function exportAnnualSalesReport(
  params: AnnualSalesReportParams,
  format: "excel" | "pdf",
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/annual-sales", {
    params: { ...params, format },
    responseType: "blob",
  });
  return data;
}

export async function exportCarLoadReport(
  params: CarLoadReportParams,
  format: "pdf",
): Promise<Blob> {
  const { zone_ids, ...rest } = params;
  const { data } = await api.get<Blob>("/reports/car-load", {
    params: {
      ...rest,
      "zone_ids[]": zone_ids,
      format,
    },
    responseType: "blob",
  });
  return data;
}

export async function exportAccountingSalesReport(
  params: AccountingSalesReportParams,
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/accounting-sales", {
    params,
    responseType: "blob",
  });
  return data;
}

export async function getSalesBySellerMonthlyReport(
  params: SalesBySellerMonthlyReportParams,
): Promise<SalesBySellerMonthlyReportResponse> {
  const { data } = await api.get<SalesBySellerMonthlyReportResponse>(
    "/reports/sales-by-seller-monthly",
    { params },
  );
  return data;
}

export async function exportSalesBySellerMonthlyReport(
  params: SalesBySellerMonthlyReportParams,
): Promise<Blob> {
  const { data } = await api.get<Blob>("/reports/sales-by-seller-monthly", {
    params: { ...params, format: "excel" },
    responseType: "blob",
  });
  return data;
}
