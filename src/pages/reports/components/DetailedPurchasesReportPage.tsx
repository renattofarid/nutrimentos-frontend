import { useState } from "react";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import { getDefaultStartDate } from "@/lib/default-date-range";
import { Filter } from "lucide-react";
import { Form } from "@/components/ui/form";
import PageWrapper from "@/components/PageWrapper";
import { GroupFormSection } from "@/components/GroupFormSection";
import { FormSelectAsync } from "@/components/FormSelectAsync";
import { DatePickerFormField } from "@/components/DatePickerFormField";
import ExportButtons from "@/components/ExportButtons";
import { useBrandSearch } from "@/pages/brand/lib/brand.hook";
import { useProduct } from "@/pages/product/lib/product.hook";
import { useSuppliers } from "@/pages/supplier/lib/supplier.hook";
import type { PersonResource } from "@/pages/person/lib/person.interface";
import { usePermission } from "@/lib/permission-guard";
import { ACTIONS } from "@/lib/permission-catalog";
import {
  useBranchAsyncSearch,
  useWarehouseAsyncSearch,
} from "../lib/reports.hook";
import { exportDetailedPurchasesReport } from "../lib/reports.actions";
import type { DetailedPurchasesReportParams } from "../lib/reports.interface";

const ROUTE = "compras-detallado";

interface FilterFormValues {
  branch_id: string;
  warehouse_id: string;
  supplier_id: string;
  brand_id: string;
  product_id: string;
  start_date: string;
  end_date: string;
}

export default function DetailedPurchasesReportPage() {
  const { can } = usePermission();
  const [isExportingExcel, setIsExportingExcel] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Del y Al por defecto: lo que va del mes, mínimo 10 días (fecha local)
  const todayStr = format(new Date(), "yyyy-MM-dd");
  const defaultStartStr = format(getDefaultStartDate(), "yyyy-MM-dd");

  const form = useForm<FilterFormValues>({
    defaultValues: {
      branch_id: "",
      warehouse_id: "",
      supplier_id: "",
      brand_id: "",
      product_id: "",
      start_date: defaultStartStr,
      end_date: todayStr,
    },
  });

  const buildParams = (
    values: FilterFormValues,
  ): DetailedPurchasesReportParams => ({
    branch_id: values.branch_id ? Number(values.branch_id) : null,
    warehouse_id: values.warehouse_id ? Number(values.warehouse_id) : null,
    supplier_id: values.supplier_id ? Number(values.supplier_id) : null,
    brand_id: values.brand_id ? Number(values.brand_id) : null,
    product_id: values.product_id ? Number(values.product_id) : null,
    from: values.start_date || null,
    to: values.end_date || null,
  });

  const handleExport = async (type: "excel" | "pdf") => {
    const setLoading =
      type === "excel" ? setIsExportingExcel : setIsExportingPdf;
    setLoading(true);
    try {
      const blob = await exportDetailedPurchasesReport(
        buildParams(form.getValues()),
        type,
      );
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte-compras-detallado.${type === "excel" ? "xlsx" : "pdf"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <Form {...form}>
        <div className="flex gap-4 items-start">
          <div className="shrink-0">
            <GroupFormSection
              title="Filtros"
              icon={Filter}
              gap="gap-2"
              cols={{ sm: 1 }}
              horizontal
            >
              <FormSelectAsync
                control={form.control}
                name="branch_id"
                label="Tienda"
                placeholder="Todas"
                useQueryHook={useBranchAsyncSearch}
                mapOptionFn={(item) => ({
                  label: item.name,
                  value: String(item.id),
                })}
              />

              <FormSelectAsync
                control={form.control}
                name="warehouse_id"
                label="Almacén"
                placeholder="Todos"
                useQueryHook={useWarehouseAsyncSearch}
                mapOptionFn={(item) => ({
                  label: item.name,
                  value: String(item.id),
                })}
              />

              <FormSelectAsync
                control={form.control}
                name="supplier_id"
                label="Proveedor"
                placeholder="Todos"
                useQueryHook={useSuppliers}
                mapOptionFn={(item: PersonResource) => ({
                  label:
                    item.business_name ||
                    `${item.names ?? ""} ${item.father_surname ?? ""} ${item.mother_surname ?? ""}`.trim(),
                  value: String(item.id),
                  description: item.number_document ?? undefined,
                })}
              />

              <FormSelectAsync
                control={form.control}
                name="brand_id"
                label="Marca"
                placeholder="Todas"
                useQueryHook={useBrandSearch}
                mapOptionFn={(item) => ({
                  label: item.name,
                  value: String(item.id),
                })}
              />

              <FormSelectAsync
                control={form.control}
                name="product_id"
                label="Producto"
                placeholder="Todos"
                useQueryHook={useProduct}
                mapOptionFn={(item) => ({
                  label: item.name,
                  value: String(item.id),
                  description: item.codigo ?? undefined,
                })}
              />

              <div className="flex justify-start gap-2">
                <DatePickerFormField
                  control={form.control}
                  name="start_date"
                  label="Del"
                  placeholder="Seleccionar fecha"
                />
                <DatePickerFormField
                  control={form.control}
                  name="end_date"
                  label="Al"
                  placeholder="Seleccionar fecha"
                  autoLabelWidth
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                {can(ROUTE, ACTIONS.EXPORTAR) && (
                  <ExportButtons
                    onExcelDownload={() => handleExport("excel")}
                    onPdfDownload={() => handleExport("pdf")}
                    excelFileName="reporte-compras-detallado.xlsx"
                    pdfFileName="reporte-compras-detallado.pdf"
                    disableExcel={isExportingExcel}
                    disablePdf={isExportingPdf}
                  />
                )}
              </div>
            </GroupFormSection>
          </div>
        </div>
      </Form>
    </PageWrapper>
  );
}
