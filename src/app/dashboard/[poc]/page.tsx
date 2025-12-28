"use client";

import { useParams } from "next/navigation";
import { useProductionPlan } from "@/hooks/useProductionPlan";
import { useProduct } from "@/hooks/useProduct";
import { useCustomer } from "@/hooks/useCustomer";
import { useAsset } from "@/hooks/useAsset";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPOCPage() {
  const { poc } = useParams();

  let hook;
  switch (poc) {
    case "ProductionPlan":
      hook = useProductionPlan();
      break;
    case "Product":
      hook = useProduct();
      break;
    case "Customer":
      hook = useCustomer();
      break;
    case "Asset":
      hook = useAsset();
      break;
    default:
      return <p>Unknown module: {poc}</p>;
  }

  const { data, isLoading, isError, error } = hook;

  if (isLoading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">{poc} Data</h1>
        <TableSkeleton columns={6} rows={5} />
      </div>
    );
  }

  if (isError) return <p>Error: {error?.message}</p>;

  const items = data?.items || [];
  if (!items.length) return <p>No {poc} data available.</p>;

  const headers = Object.keys(items[0]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{poc} Data</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="px-4 py-2 border border-gray-300 text-left font-semibold"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((row: any, idx: number) => (
              <tr key={idx} className="hover:bg-gray-50">
                {headers.map((header) => (
                  <td
                    key={header}
                    className="px-4 py-2 border border-gray-300 whitespace-nowrap"
                  >
                    {String(row[header])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Skeleton table component
function TableSkeleton({ columns = 6, rows = 6 }: { columns?: number; rows?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="px-4 py-3 border border-gray-300">
                <Skeleton className="h-4 w-24" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-gray-50">
              {Array.from({ length: columns }).map((_, colIdx) => (
                <td key={colIdx} className="px-4 py-3 border border-gray-300">
                  <Skeleton className={colIdx % 3 === 0 ? "h-4 w-28" : colIdx % 3 === 1 ? "h-4 w-16" : "h-4 w-20"} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
