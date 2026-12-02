import type { ModelComplete } from "@/lib/core.interface";
import type { Links, Meta } from "@/lib/pagination.interface";
import { FileText } from "lucide-react";

const ROUTE = "/reportes";
const NAME = "Reportes";

export const REPORTS: ModelComplete<any> = {
  MODEL: {
    name: NAME,
    description: "Gestión de reportes.",
    plural: "Reportes",
    gender: false,
  },
  ICON: "FileText",
  ICON_REACT: FileText,
  ENDPOINT: "/reports",
  QUERY_KEY: "reports",
  ROUTE,
  ROUTE_ADD: "",
  ROUTE_UPDATE: "",
  TITLES: {
    create: {
      title: "",
      subtitle: "",
    },
    update: {
      title: "",
      subtitle: "",
    },
    delete: {
      title: "",
      subtitle: "",
    },
  },
  EMPTY: {},
};

// Customer Account Statement Report
export const CUSTOMER_ACCOUNT_STATEMENT_ROUTE = `${ROUTE}/estado-cuenta-clientes`;

// Real Customer Account Statement Report
export const REAL_CUSTOMER_ACCOUNT_STATEMENT_ROUTE = `${ROUTE}/estado-cuenta-real`;

// Inventory Report
export const INVENTORY_REPORT_ROUTE = `${ROUTE}/inventario`;

// Kardex Report
export const KARDEX_REPORT_ROUTE = `${ROUTE}/kardex`;
// Fecha de inicio del Kardex abierto desde Inventario: 1 de enero del año actual
export const getKardexYearStart = () => `${new Date().getFullYear()}-01-01`;

// Sale By Seller Report
export const SALE_BY_SELLER_REPORT_ROUTE = `${ROUTE}/venta-por-vendedor`;

// Delivery Sheet Report
export const DELIVERY_SHEET_REPORT_ROUTE = `${ROUTE}/planilla-reparto`;

// Commissions Report
export const COMMISSIONS_REPORT_ROUTE = `${ROUTE}/comisiones`;

// Car Load Report
export const CAR_LOAD_REPORT_ROUTE = `${ROUTE}/llenado-carros`;

// Detailed Sales Report
export const DETAILED_SALES_REPORT_ROUTE = `${ROUTE}/ventas-detallado`;

// Credit Detailed Sales Report
export const CREDIT_DETAILED_SALES_REPORT_ROUTE = `${ROUTE}/ventas-detallado-credito`;

// Sales By Product Report
export const SALES_BY_PRODUCT_REPORT_ROUTE = `${ROUTE}/ventas-por-producto`;

// Sales Register Report
export const SALES_REGISTER_REPORT_ROUTE = `${ROUTE}/registro-ventas`;

// Purchase Register Report
export const PURCHASE_REGISTER_REPORT_ROUTE = `${ROUTE}/registro-compras`;

// Detailed Purchases Report
export const DETAILED_PURCHASES_REPORT_ROUTE = `${ROUTE}/compras-detallado`;

// Annual Sales Report
export const ANNUAL_SALES_REPORT_ROUTE = `${ROUTE}/ventas-anuales`;

// Accounting Sales Report
export const ACCOUNTING_SALES_REPORT_ROUTE = `${ROUTE}/ventas-contabilidad`;

// Sale Tickets Print Report
export const SALE_TICKETS_PRINT_ROUTE = `${ROUTE}/imprimir-tickets`;

// Cost of Sales Report
export const COST_OF_SALES_REPORT_ROUTE = `${ROUTE}/costo-de-ventas`;

// Sales By Seller Monthly Report
export const SALES_BY_SELLER_MONTHLY_REPORT_ROUTE = `${ROUTE}/ventas-detalladas-por-vendedor`;

export interface CustomerAccountStatementParams {
  zone_id?: number | null;
  customer_id?: number | null;
  vendedor_id?: number | null;
  payment_type?: "CONTADO" | "CREDITO" | null;
  start_date?: string | null;
  end_date?: string | null;
  query_type?: "solo_deuda" | "todo" | null;
  show_old?: boolean | null;
  export?: "excel" | "pdf" | null;
}

// Estructura de venta individual
export interface Sale1 {
  id: number;
  date: string;
  document_number: string;
  document_type: string;
  payment_type: string;
  total_amount: number;
  paid_amount: number;
  debt_amount: number;
  days_overdue: number;
  reference: string;
}

// Estructura de cliente con sus ventas
export interface Customer {
  customer_id: number;
  customer_name: string;
  customer_zone: string;
  total_debt: number;
  sales: Sale1[];
}

// Estructura de vendedor con sus clientes
export interface Vendor {
  vendedor_id: number;
  vendedor_name: string;
  total_debt: number;
  customers: Customer[];
}

// Estructura de zona con sus vendedores
export interface Zone {
  zone_id: number;
  zone_name: string;
  total_debt: number;
  vendors: Vendor[];
}

// Respuesta completa del backend
export interface CustomerAccountStatementResponse {
  message: string;
  data: Zone[];
  filters: {
    zone_id: number | null;
    customer_id: number | null;
    vendedor_id: number | null;
    payment_type: string | null;
    start_date: string | null;
    end_date: string | null;
    query_type: string;
    show_old: boolean;
  };
}

// ─── Inventory Report ───────────────────────────────────────────────────────

export interface InventoryReportParams {
  product_id?: number | null;
  warehouse_id?: number | null;
  from?: string | null;
  to?: string | null;
  page?: number | null;
  per_page?: number | null;
  export?: "excel" | null;
}

export interface InventoryItem {
  id: number;
  warehouse_id: number;
  warehouse_name: string;
  product_id: number;
  product_code: string;
  product_name: string;
  weight_per_sack?: number;
  stock: string;
  stock_sacks?: number;
  stock_kg?: number;
  stock_tn?: number;
  min_stock: string;
  max_stock: string;
  created_at: string;
}

export interface InventoryReportResponse {
  data: InventoryItem[];
  links: Links;
  meta: Meta;
}

// ─── Kardex Report ──────────────────────────────────────────────────────────
export interface KardexReportResponse {
  data: KardexItem[];
  links: Links;
  meta: Meta;
  summary?: KardexSummary;
}

export interface KardexSummary {
  entradas: number;
  salidas: number;
  stock: {
    total_sacos: number;
    total_kg: number;
    total_toneladas: number;
  };
}

export interface KardexItem {
  id: number;
  movement_type: string;
  document_type: string;
  document_number: string;
  description?: string | null;
  movement_date: string;
  movement_date_formatted: string;
  product_id: number;
  product: Product1;
  warehouse_id: number;
  warehouse: Warehouse;
  quantity_in: number;
  quantity_kg_in: number;
  quantity_sacks_in: number;
  unit_cost_in: number;
  total_cost_in: number;
  quantity_out: number;
  quantity_kg_out: number;
  quantity_sacks_out: number;
  unit_cost_out: number;
  total_cost_out: number;
  balance_quantity: number;
  balance_kg: number;
  balance_sacks: number;
  balance_unit_cost: number;
  balance_total_cost: number;
  warehouse_document_id: null | number;
  warehouse_document?: Warehousedocument;
  sale_id: null | number;
  user_id: number;
  user: User;
  observations: null | string;
  created_at: string;
  created_at_formatted: string;
  sale?: Sale;
}

interface KardexSaleCustomer {
  id: number;
  type_person: string;
  number_document: null | string;
  names: null | string;
  father_surname: null | string;
  mother_surname: null | string;
  business_name: null | string;
  commercial_name: null | string;
  document_type_name: string;
}

interface Sale {
  id: number;
  serie: string;
  numero: string;
  document_type: string;
  total_amount: number;
  customer?: KardexSaleCustomer | null;
}

interface User {
  id: number;
  name: string;
  email: null;
}

interface Warehousedocument {
  id: number;
  document_number: string;
  document_type: string;
  motive: string;
}

interface Warehouse {
  id: number;
  name: string;
  code: null;
}

interface Product1 {
  id: number;
  name: string;
  codigo?: string;
  sku?: string;
  unit: Unit;
}

interface Unit {
  id: number;
  name: string;
  code: string;
  created_at: string;
}

/**
 * --------- KARDEX REPORT PARAMETERS
 */
export interface KardexReportParams {
  product_id?: number | null;
  warehouse_id?: number | null;
  from?: string | null;
  to?: string | null;
  export?: "excel" | null;
  page?: number;
  per_page?: number;
}

// Item plano para la tabla con información de jerarquía (legacy)
export interface CustomerAccountStatementTableItem {
  id: string;
  type: "zone" | "vendor" | "customer" | "sale";
  level: number;
  zone_id?: number;
  zone_name?: string;
  vendedor_id?: number;
  vendedor_name?: string;
  customer_id?: number;
  customer_name?: string;
  customer_zone?: string;
  sale_id?: number;
  date?: string;
  document_number?: string;
  document_type?: string;
  payment_type?: string;
  total_amount?: number;
  paid_amount?: number;
  debt_amount?: number;
  days_overdue?: number;
  reference?: string;
  total_debt: number;
  parentId?: string;
  hasChildren: boolean;
}

// Fila plana — una fila por venta
export interface AccountStatementFlatRow {
  id: string;
  zone_id: number;
  zone_name: string;
  vendedor_id: number;
  vendedor_name: string;
  customer_id: number;
  customer_name: string;
  customer_zone: string;
  sale_id: number;
  date: string;
  document_number: string;
  document_type: string;
  payment_type: string;
  total_amount: number;
  paid_amount: number;
  debt_amount: number;
  days_overdue: number;
  reference: string;
}

/**
 * SALE BY WORKER REPORT
 */

export interface SaleBySellerReportParams {
  document_type?: string;
  start_date?: string | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  status?: string | null;
  vendedor_id?: number | null;
  warehouse_id?: number | null;
}

export interface SaleBySellerReportResponse {
  summary: Summary;
  by_seller: Byseller[];
  data: SaleWorkerReportResource[];
}

export interface SaleWorkerReportResource {
  sale_id: number;
  issue_date: string;
  document_type: string;
  document_number: string;
  seller: Seller;
  customer: Seller;
  warehouse: Seller;
  payment_type: string;
  products: Product[];
  subtotal: string;
  tax_amount: string;
  total_amount: string;
  cost_total: number;
  profit: number;
  margin: number;
  status: string;
}

interface Product {
  id: number;
  name: string;
  quantity: null;
  price: string;
  total: string;
}

interface Byseller {
  seller: Seller;
  total_sales: number;
  total_amount: number;
  total_cost: number;
  total_profit: number;
  avg_margin: number;
}

interface Seller {
  id: number;
  name: string;
}

interface Summary {
  total_sales: number;
  total_amount: number;
  total_cost: number;
  total_profit: number;
}

/**
 * DELIVERY SHEET REPORT
 */

export interface DeliverySheetReportParams {
  customer_id?: number | null;
  start_date?: string | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  modality?: "PUBLICO" | "PRIVADO" | null;
  status?:
    | "REGISTRADA"
    | "ENVIADA"
    | "ACEPTADA"
    | "RECHAZADA"
    | "EN_TRANSITO"
    | "ENTREGADA"
    | "ANULADA"
    | null;
  transfer_date?: string | null;
  vehicle_id?: number | null;
  warehouse_id?: number | null;
}

export interface DeliverySheetReportResponse {
  summary: DeliverySheetSummary;
  data: DeliverySheetDatum[];
}

export interface DeliverySheetSummary {
  total_guides: number;
  total_weight: number;
  total_packages: number;
  by_vehicle: DeliverySheetByVehicle[];
}

export interface DeliverySheetByVehicle {
  plate: string;
  total_guides: number;
  total_weight: number;
  total_packages: number;
}

export interface DeliverySheetDatum {
  guide_id: number;
  guide_number: string;
  issue_date: string;
  transfer_date: string;
  modality: string;
  motive: string;
  status: string;
  vehicle: DeliverySheetVehicle;
  driver: DeliverySheetDriver | null;
  carrier: DeliverySheetCarrier | null;
  origin: DeliverySheetOrigin;
  destination: DeliverySheetDestination;
  customer: DeliverySheetNamedEntity;
  sale_document_number: string;
  total_weight: string;
  total_packages: number;
  unit_measurement: string;
  registered_by: string;
  details: DeliverySheetDetail[];
}

export interface DeliverySheetDetail {
  product: DeliverySheetNamedEntity;
  quantity_sacks: string;
  quantity_kg: string;
  unit_code: string;
  description: string;
}

export interface DeliverySheetNamedEntity {
  id: number;
  name: string;
}

export interface DeliverySheetDestination {
  address: string;
  ubigeo: string;
}

export interface DeliverySheetOrigin {
  warehouse: string;
  address: string;
  ubigeo: string;
}

export interface DeliverySheetCarrier {
  name: string;
  document_number: string;
  mtc_number: string;
}

export interface DeliverySheetDriver {
  name: string;
  document_number: string;
  license: string;
}

export interface DeliverySheetVehicle {
  id: number | null;
  plate: string | null;
}

/**
 * COMMISSIONS REPORT
 */

export interface CommissionsReportParams {
  selected_month?: string | null;
  commission_rates?: Record<number, number>;
  format?: "excel" | null;
}

export interface CommissionsReportResponse {
  data: CommissionDatum[];
  labels: CommissionLabels;
}

export interface CommissionLabels {
  month1: string;
  month2: string;
}

export interface CommissionDatum {
  codigo: number;
  vendedor: string;
  toneladas: number;
  importe_cobrado: number;
  pct_comision: number;
  importe_comision: number;
  importe_vendido: number;
  por_cobrar: number;
}

/**
 * CAR LOAD REPORT
 */

export interface CarLoadReportParams {
  zone_ids?: number[];
  branch_id?: number | null;
  company_id?: number | null;
  date_from?: string | null;
  date_to?: string | null;
  format?: "json" | "pdf" | null;
}

export interface CarLoadKgGroup {
  kg: number;
  count: number;
  label: string;
}

export interface CarLoadRow {
  cod: string;
  name: string;
  unit: string;
  sacos: number;
  kg_total: number;
  kg_grupos: CarLoadKgGroup[];
  kg_label: string;
  ton: number;
  contado: number;
  credito: number;
  total: number;
}

export interface CarLoadTotals {
  sacos: number;
  kg_total: number;
  ton: number;
  contado: number;
  credito: number;
  total: number;
}

export interface CarLoadReportData {
  company: string;
  branch: string;
  zones: string[];
  date_from: string | null;
  date_to: string | null;
  rows: CarLoadRow[];
  totals: CarLoadTotals;
  sales_count: number;
}

export interface CarLoadReportResponse {
  message: string;
  data: CarLoadReportData;
}

/**
 * DETAILED SALES REPORT
 */

export interface DetailedSalesReportParams {
  branch_id?: number | null;
  customer_id?: number | null;
  document_type?: "FACTURA" | "BOLETA" | "TICKET" | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  payment_type?: "CONTADO" | "CREDITO" | null;
  start_date?: string | null;
  vendedor_id?: number | null;
  warehouse_id?: number | null;
  zone_id?: number | null;
  brand_id?: number | null;
  product_id?: number | null;
  line?: string | null;
}

export interface DetailedSaleItem {
  fecha: string;
  nro_doc: string;
  dni_ruc: string;
  nombre: string;
  direccion: string;
  telefono: string;
  tienda: string;
  cod_producto: string;
  producto: string;
  sac: string;
  kg: string;
  precio: string;
  sub_total: string;
  igv: string;
  total: string;
  vendedor: string;
}

export interface DetailedSalesReportResponse {
  data: DetailedSaleItem[];
  total: number;
}

/**
 * DETAILED PURCHASES REPORT
 */

export interface DetailedPurchasesReportParams {
  branch_id?: number | null;
  warehouse_id?: number | null;
  supplier_id?: number | null;
  brand_id?: number | null;
  product_id?: number | null;
  start_date?: string | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
}

/**
 * SALES BY PRODUCT REPORT
 */

export interface SalesByProductReportParams {
  branch_id?: number | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  start_date?: string | null;
  vendedor_id?: number | null;
  warehouse_id?: number | null;
  zone_id?: number | null;
}

export interface SalesByProductItem {
  codigo: string;
  producto: string;
  sacos: number;
  kg: number;
  tn: number;
  sin_igv: number;
  con_igv: number;
  p_prom: number;
  is_taxed: boolean;
}

export interface SalesByProductReportResponse {
  data: SalesByProductItem[];
  total: number;
}

/**
 * ANNUAL SALES REPORT
 */

export interface AnnualSalesReportParams {
  branch_id?: number | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  start_date?: string | null;
  vendedor_id?: number | null;
  warehouse_id?: number | null;
  zone_id?: number | null;
  year?: number | null;
}

/**
 * ACCOUNTING SALES REPORT
 */

export interface AccountingSalesReportParams {
  branch_id?: number | null;
  document_type?: "FACTURA" | "BOLETA" | "TICKET" | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  payment_type?: "CONTADO" | "CREDITO" | null;
  start_date?: string | null;
  warehouse_id?: number | null;
}

export interface AnnualSalesMonths {
  "1": number;
  "2": number;
  "3": number;
  "4": number;
  "5": number;
  "6": number;
  "7": number;
  "8": number;
  "9": number;
  "10": number;
  "11": number;
  "12": number;
}

export interface AnnualSalesItem {
  zona: string;
  vendedor: string;
  codigo: string;
  producto: string;
  months: AnnualSalesMonths;
  total: number;
}

export interface AnnualSalesReportResponse {
  data: AnnualSalesItem[];
  total: number;
}

/**
 * COST OF SALES REPORT
 */

export interface CostOfSalesReportParams {
  branch_id?: number | null;
  brand_id?: number | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  product_id?: number | null;
  start_date?: string | null;
  warehouse_id?: number | null;
}

/**
 * SALES BY SELLER MONTHLY REPORT
 */
export interface SalesBySellerMonthlyReportParams {
  document_type?: "FACTURA" | "BOLETA" | "TICKET" | null;
  end_date?: string | null;
  format?: "excel" | "pdf" | null;
  person_id?: number | null;
  start_date?: string | null;
  status?: "REGISTRADA" | "PARCIAL" | "PAGADA" | "ANULADA" | null;
  warehouse_id?: number | null;
}

export interface SalesBySellerMonthlyItem {
  vendedor: string;
  mes: string;
  contado_sin_igv: number;
  contado_monto: number;
  contado_docs: number;
  credito_sin_igv: number;
  credito_monto: number;
  credito_docs: number;
  total_sin_igv: number;
  total_monto: number;
  total_docs: number;
}

export interface SalesBySellerMonthlyReportResponse {
  data: SalesBySellerMonthlyItem[];
  total: number;
}
