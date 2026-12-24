import CreateFormProduct from "@/components/dashboard/products/product/createForm";
import { getDataKategoriProduk } from "@/components/dashboard/products/kategori/data";
import { getDataJenisProduk } from "@/components/dashboard/products/jenis/data";
import { getDataCollabsProduk } from "@/components/dashboard/products/collabs/data";
import { getDataSubProduk } from "@/components/dashboard/products/sub/data";
import { getDataTipeSizeProduk } from "@/components/dashboard/products/size/data";

export const dynamic = "force-dynamic";

const CreateFormPage = async () => {
  const kategori = await getDataKategoriProduk();
  const jenis = await getDataJenisProduk();
  const collabs = await getDataCollabsProduk();
  const sub = await getDataSubProduk();
  const tipeSize = await getDataTipeSizeProduk();
  return (
    <div className="">
      <CreateFormProduct
        kategori={kategori}
        jenis={jenis}
        collabs={collabs}
        sub={sub}
        tipeSize={tipeSize}
      />
    </div>
  );
};

export default CreateFormPage;
