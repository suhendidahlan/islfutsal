"use client";
import Navbar from "@/components/pageComponent/products/navbar/page";
import ViewYoutube from "@/components/pageComponent/youtube/homeFooter";
import CrossFadeImage from "@/components/pageComponent/products/carousel/carouselPage";
import Image from "next/image";
import Link from "next/link";
import FollowUsHome from "@/components/pageComponent/followus/homePage";
import {
  aboutus,
  artikel,
  collabsProduk,
  gambar,
  imgProduk,
  items,
  kategoriProduk,
  produk,
  youtube,
} from "@prisma/client";
import { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ScrollToTop from "@/components/pageComponent/pageToTop";
import { useRouter } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa6";
import { ArrowRight } from "lucide-react";
import CrossFadeProduk from "@/components/pageComponent/products/carousel/suheSlider";
import CrossFadeDiscount from "@/components/pageComponent/products/carousel/discSlider";
import MainProductsHome from "@/components/pageComponent/products/carousel/mainProduct";
import PriorityProductsHome from "@/components/pageComponent/products/carousel/priorityProduk";

export default function Home() {
  const [session, setSession] = useState<any>();
  const user = session?.user;
  const role: any = session?.user.role;
  const [poster, setPoster] = useState<gambar[]>([]);
  const [logoSponsorA, setLogoSponsorA] = useState<gambar[]>([]);
  const [newsList, setNewsList] = useState<artikel[]>([]);
  const [youtubeHome, setYoutubeHome] = useState<youtube>();
  const [youtubeList, setYoutubeList] = useState<youtube[]>([]);
  const [followUs, setFollowUs] = useState<gambar[]>([]);
  const [posterMainProduk, setPosterMainProduk] = useState<gambar[]>([]);
  const [allItems, setAllItems] = useState<items[]>([]);
  const [imgProduk, setImgProduk] = useState<imgProduk[]>([]);

  const [newArivals, setNewArivals] = useState<produk[]>([]);
  const [discProducts, setDiscProducts] = useState<produk[]>([]);
  const [mainProducts, setMainProducts] = useState<produk[]>([]);
  const [prioPrduk, setPrioProduk] = useState<produk[]>([]);
  const [kategori, setKategori] = useState<kategoriProduk[]>([]);
  const [collabs, setCollabs] = useState<collabsProduk[]>([]);
  const [statement, setStatement] = useState<aboutus[]>([]);
  const [myTelp, setMyTelp] = useState("");
  const [payment, setPayment] = useState<gambar[]>([]);
  const [qris, setQris] = useState<gambar[]>([]);
  const [bank, setBank] = useState<gambar[]>([]);

  useEffect(() => {
    if (payment.length > 0) {
      const qr = payment.filter((item) => item.title === "qris");
      setQris(qr);
      const bk = payment.filter((item) => item.title === "bank");
      setBank(bk);
    }
  }, [payment]);

  //whatsapp

  const handleClick = async () => {
    const message =
      "Hello, saya tertarik untuk melihat produk-produk yang tersedia di SUHE Store.";
    window.open(
      `https://wa.me/${myTelp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  // const handleClick = async () => {
  //   const message = "Hello, nama saya Suhendi Dahlan";
  //   window.open(
  //     `https://web.whatsapp.com/send/?phone=6285962384140&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`,
  //   );
  // };

  useEffect(() => {
    async function fetching(url: string) {
      await fetch(url)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setSession(data.session);
          setPoster(data.poster);
          setLogoSponsorA(data.logoSponsorA);
          setNewsList(data.newsList);
          setYoutubeHome(data.youtubeHome);
          setYoutubeList(data.youtubeList);
          setFollowUs(data.followUs);
          setPosterMainProduk(data.posterMainProduk);
          setAllItems(data.allItems);
          setNewArivals(data.newArivals);
          setDiscProducts(data.discProducts);
          setMainProducts(data.mainProducts);
          setPrioProduk(data.prioProduk);
          setKategori(data.kategori);
          setCollabs(data.collabs);
          setImgProduk(data.imgProduk);
          setMyTelp(data.myTelp);
          setPayment(data.payment);
        });
    }
    fetching(`/api/products/home`);
  }, []);

  //reload
  const [lastScrollY, setLastScrollY] = useState(0);
  const [show1, setShow1] = useState(false);
  const controlNavbar = () => {
    setLastScrollY(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);
  useEffect(() => {
    if (lastScrollY >= 50) {
      setShow1(true);
    }
  }, [lastScrollY]);

  const [scrollA, setScrollA] = useState(600);
  const [scrollB, setScrollB] = useState(1000);
  const [scrollC, setScrollC] = useState(1300);
  const [scrollD, setScrollD] = useState(1600);
  useEffect(() => {
    if (prioPrduk.length == 0) {
      if (mainProducts.length == 1 || mainProducts.length == 2) {
        setScrollA(1200);
        setScrollB(1600);
        setScrollC(2000);
        setScrollD(2400);
      } else if (mainProducts.length == 3 || mainProducts.length == 4) {
        setScrollA(1500);
        setScrollB(1900);
        setScrollC(2300);
        setScrollD(2700);
      } else if (mainProducts.length == 5 || mainProducts.length == 6) {
        setScrollA(1800);
        setScrollB(2200);
        setScrollC(2600);
        setScrollD(3000);
      }
    } else if (prioPrduk.length == 1) {
      if (mainProducts.length == 0) {
        setScrollA(900);
        setScrollB(1300);
        setScrollC(1700);
        setScrollD(2100);
      } else if (mainProducts.length == 1 || mainProducts.length == 2) {
        setScrollA(1600);
        setScrollB(2000);
        setScrollC(2400);
        setScrollD(2800);
      } else if (mainProducts.length == 3 || mainProducts.length == 4) {
        setScrollA(1900);
        setScrollB(2300);
        setScrollC(2700);
        setScrollD(3100);
      } else if (mainProducts.length == 5 || mainProducts.length == 6) {
        setScrollA(2200);
        setScrollB(2600);
        setScrollC(3000);
        setScrollD(3400);
      }
    } else if (prioPrduk.length == 2) {
      if (mainProducts.length == 0) {
        setScrollA(1300);
        setScrollB(1700);
        setScrollC(2100);
        setScrollD(2500);
      } else if (mainProducts.length == 1 || mainProducts.length == 2) {
        setScrollA(2000);
        setScrollB(2400);
        setScrollC(2800);
        setScrollD(3200);
      } else if (mainProducts.length == 3 || mainProducts.length == 4) {
        setScrollA(2300);
        setScrollB(3000);
        setScrollC(3100);
        setScrollD(3500);
      } else if (mainProducts.length == 5 || mainProducts.length == 6) {
        setScrollA(2600);
        setScrollB(3000);
        setScrollC(3400);
        setScrollD(3800);
      }
    } else if (prioPrduk.length == 3) {
      if (mainProducts.length == 0) {
        setScrollA(1700);
        setScrollB(2100);
        setScrollC(2500);
        setScrollD(2900);
      } else if (mainProducts.length == 1 || mainProducts.length == 2) {
        setScrollA(2400);
        setScrollB(2800);
        setScrollC(3200);
        setScrollD(3600);
      } else if (mainProducts.length == 3 || mainProducts.length == 4) {
        setScrollA(2700);
        setScrollB(3400);
        setScrollC(3500);
        setScrollD(3900);
      } else if (mainProducts.length == 5 || mainProducts.length == 6) {
        setScrollA(3000);
        setScrollB(3400);
        setScrollC(3800);
        setScrollD(4200);
      }
    }
  }, [mainProducts, prioPrduk]);

  return (
    <div className="">
      {/* <ScrollToTop /> */}
      <Navbar data={user} role={role} images={imgProduk} />
      <div className="h-20 laptop:h-16"></div>
      <div className="mt-10 laptop:mt-4">
        {poster.length == 0 ? (
          <></>
        ) : (
          <div className="">
            <CrossFadeImage gambar={poster} />
            <div className="h-[200px]"></div>
          </div>
        )}
      </div>
      <br />
      <div
        className={`${newArivals.length > 0 ? `laptop:mt-[700px] laptop:ml-[5%]` : `hidden`}`}
      >
        <div className="px-6 py-2 text-lg font-bold mt-4">NEW ARRIVALS</div>
        <CrossFadeProduk
          produk={newArivals}
          allItems={allItems}
          imgProduk={imgProduk}
        />
        <div className="text-center text-sm">
          <button className="active:bg-blue-200 text-center px-5 py-2 border border-black shadow-md rounded-xl">
            <Link href={`/products?category=other&search=all`}>View All</Link>
          </button>
        </div>
      </div>
      <div
        className={`duration-300 ease-out laptop:ml-[5%] ${show1 == true ? `opacity-100` : `translate-y-[50px] opacity-0`}`}
      >
        <div className="px-6 py-2 text-lg font-bold mt-4">DISCOUNT PRICE</div>
        <CrossFadeDiscount
          produk={discProducts}
          allItems={allItems}
          imgProduk={imgProduk}
        />
        <div className="text-center text-sm">
          <button className="active:bg-blue-200 text-center px-5 py-2 border border-black shadow-md rounded-xl">
            <Link href={`/products?category=other&search=disc`}>View All</Link>
          </button>
        </div>
      </div>

      <div className={mainProducts.length > 0 ? `` : `hidden`}>
        <div
          className={`duration-300 ease-out laptop:ml-[5%] my-8 ${show1 == true ? `opacity-100` : `translate-y-[50px] opacity-0`}`}
        >
          <div className="p-2">
            {posterMainProduk.map((pos) => (
              <div className="" key={pos.id}>
                <Link href={`/products?category=other&search=all`}>
                  <Image
                    className="laptop:w-full"
                    src={pos.image}
                    alt=""
                    width={400}
                    height={400}
                  />
                </Link>
              </div>
            ))}
          </div>
          <MainProductsHome
            produk={mainProducts}
            allItems={allItems}
            imgProduk={imgProduk}
          />
          <div className="text-center text-sm">
            <div className="active:bg-blue-200 text-center py-2 border border-black shadow-md rounded-xl cursor-pointer mx-3">
              <Link href={`/products?category=show&search=home`}>
                Lihat Semua
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`duration-300 ease-out ${lastScrollY >= scrollA ? `opacity-100` : `translate-y-[50px] opacity-0`}`}
      >
        <div className="px-6 py-2 text-lg font-bold mt-4 text-center">
          PRODUCT by CATEGORIES
        </div>
        <div className="flex justify-center">
          <div className="mx-2 grid grid-cols-2 tablet:grid-cols-2 laptop:grid-cols-4">
            {kategori.map((item: kategoriProduk) => (
              <div className="m-0.5 block text-center" key={item.id}>
                <div className="p-2">
                  <Link href={`/products?category=featured&search=${item.id}`}>
                    <Image
                      className="laptop:w-[330px] active:grayscale-100"
                      src={item.image}
                      alt=""
                      width={400}
                      height={400}
                    />
                  </Link>
                </div>
                <div className="py-1 px-2 text-[16px] font-medium flex justify-around items-center italic">
                  <Link
                    className="active:bg-blue-200"
                    href={`/products?category=featured&search=${item.id}`}
                  >
                    {item.title}
                  </Link>
                  <Link
                    className="active:bg-blue-200"
                    href={`/products?category=featured&search=${item.id}`}
                  >
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        className={`my-8 duration-300 ease-out ${lastScrollY >= scrollB ? `opacity-100` : `translate-y-[50px] opacity-0`}`}
      >
        <div className="font-bold border-b text-xl my-2 text-center">
          SUHE Collaborations
        </div>
        <div className="laptop:grid laptop:grid-cols-2 laptop:mx-[5%]">
          {collabs.map((item: collabsProduk) => (
            <div className="m-0.5 block text-center rounded-md" key={item.id}>
              <div className="p-2">
                <Link href={`/products?category=collabs&search=${item.id}`}>
                  <Image
                    className="rounded-md laptop:w-full"
                    src={item.image}
                    alt=""
                    width={400}
                    height={400}
                  />
                </Link>
              </div>
              <div className="py-1 px-2 text-[16px] font-medium flex justify-around items-center italic">
                <Link
                  className="active:bg-blue-200"
                  href={`/products?category=collabs&search=${item.id}`}
                >
                  {item.title}
                </Link>
                <Link
                  className="active:bg-blue-200"
                  href={`/products?category=collabs&search=${item.id}`}
                >
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`duration-300 ease-out ${lastScrollY >= scrollC ? `opacity-100` : `translate-y-[50px] opacity-0`}`}
      >
        <div className="p-4 bg-stone-100 my-4 laptop:px-[5%]">
          <div className="font-bold border-b text-xl my-2">Articles</div>
          <div className="laptop:grid laptop:grid-cols-2 laptop:gap-2">
            {newsList.map((item: artikel) => (
              <div
                className="bg-stone-200 p-2 rounded-md text-sm m-1"
                key={item.id}
              >
                <Link className="active:bg-blue-200" href={`/news/${item.id}`}>
                  <p>{item.title}</p>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center my-2 underline">
            <Link className="active:bg-blue-200" href={`/news`}>
              Lihat Semua
            </Link>
          </div>
        </div>
      </div>
      <div
        className={`duration-300 ease-out ${lastScrollY >= scrollD ? `opacity-100` : `translate-y-[50px] opacity-0`}`}
      >
        <div
          className="px-4 py-8 my-2 bg-sky-700 laptop:px-[15%]"
          // style={{ backgroundImage: `url(${bgImage2.src})` }}
        >
          <div className="text-center font-bold text-2xl text-white mb-4">
            SUHE APPAREL
          </div>
          <div className="">
            <iframe
              className="my-2 rounded-lg w-full h-[200px] tablet:h-[430px] laptop:h-[360px]"
              width="560"
              height="290"
              src={youtubeHome?.kode}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
              allowFullScreen
            ></iframe>
          </div>
          <div className="text-center text-sm text-white italic my-2">
            <p>Watch our videos on Youtube Channel.</p>
          </div>
          <div className="flex justify-center mt-4">
            <button className="flex justify-center items-center text-white border border-white rounded-md px-4 py-1">
              <Link href={`https://www.youtube.com/@suhendidahlan`}>
                Watch Us
              </Link>
              <ArrowRight size={20} className="text-white opacity-50" />
            </button>
          </div>
        </div>
      </div>
      <div className="laptop:mx-[5%]">
        <ViewYoutube data={youtubeList} />
      </div>
      <div className="laptop:mx-[5%]">
        {logoSponsorA.length == 0 ? (
          <></>
        ) : (
          <div className="mb-[90px]">
            <CrossFadeImage gambar={logoSponsorA} />
          </div>
        )}
      </div>
      <br />
      <div className="laptop:mx-[5%]">
        <FollowUsHome data={followUs} />
      </div>

      <div className={`${newArivals.length > 0 ? `my-8` : `hidden`}`}>
        <div className="font-bold border-b text-xl my-2 text-center">
          Original ID Product
        </div>
        <div className="my-5 mx-[15%] text-center italic">
          SUHE product originally attached by ID Product. Check it on the link
          below.
        </div>
        <div className="text-center text-sm">
          <button className="active:bg-blue-200 text-center px-5 py-2 border border-black shadow-md rounded-xl">
            <Link href={`/ori`}>Check It</Link>
          </button>
        </div>
      </div>

      <div className="bg-stone-100 p-8 mt-8">
        {statement.map((term) => (
          <div className="" key={term.id}>
            <div className="text-center font-bold text-xl my-5 text-slate-800">
              {term.subTitle}
            </div>
            <div className="text-sm text-center tracking-wider leading-6 text-slate-700 laptop:mx-[20%]">
              <p dangerouslySetInnerHTML={{ __html: term.isi }}></p>
            </div>
          </div>
        ))}
      </div>
      <div className="m-4 laptop:mx-[5%]">
        <p className="font-bold italic border-b pb-3 laptop:text-center">
          Payment Gateway
        </p>
        <div className={qris.length > 0 ? `my-3` : `hidden`}>
          <p className="text-xs text-slate-500 laptop:text-center">
            Digital Payment
          </p>
          <div className="grid grid-cols-6 gap-2 my-1 laptop:flex laptop:justify-center">
            {qris.map((item: gambar) => (
              <Image
                src={item.image}
                alt=""
                width={50}
                height={50}
                className="mx-1 w-[50px]"
                key={item.id}
              />
            ))}
          </div>
        </div>
        <div className={bank.length > 0 ? `my-3` : `hidden`}>
          <p className="text-xs text-slate-500 laptop:text-center">M-Banking</p>
          <div className="grid grid-cols-6 gap-2 my-1 laptop:flex laptop:justify-center">
            {bank.map((item: gambar) => (
              <Image
                src={item.image}
                alt=""
                width={50}
                height={50}
                className="mx-1 w-[50px]"
                key={item.id}
              />
            ))}
          </div>
        </div>
      </div>
      {/* <div className="my-10">
        <SponsorFooterList />
      </div> */}
      <div
        className="bg-slate-800 w-min p-4 rounded-full fixed 
          bottom-12 right-4 cursor-pointer md:right-8"
        onClick={handleClick}
      >
        <FaWhatsapp color="white" className="w-7 h-7 md:w-10 md:h-10" />
      </div>
    </div>
  );
}
