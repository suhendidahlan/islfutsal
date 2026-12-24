import { notFound } from "next/navigation";
import { getDataTransaksiProdukById } from "@/components/transaksi/product/data";
import EditFormTransaksi from "@/components/dashboard/products/transaksi/editForm";

const EditPage = async ({ params }: { params: { id: string } }) => {
  const data = await getDataTransaksiProdukById(params.id);
  if (!data) return notFound;
  return (
    <div className="flex items-center justify-center br-slate-100">
      <div className="laptop:my-5 mb-10">
        <h1 className="text-2xl font-bold mb-5 border-b pb-2">
          Edit Transaksi
        </h1>
        <EditFormTransaksi data={data} />
      </div>
    </div>
  );
};

export default EditPage;
