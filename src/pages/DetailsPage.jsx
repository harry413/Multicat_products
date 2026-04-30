import { useParams, Link } from "react-router-dom";
import { TiArrowBack } from "react-icons/ti";
import productData from "../data.json";

export default function DetailPage() {
  const { itemname } = useParams();
  const item = productData.find((p) => p.itemname === decodeURIComponent(itemname));

  if (!item) return <div>Item Not Found</div>;

  return (
    <div className="min-h-screen bg-linear-to-r from-zinc-500 via-stone-600 to-zinc-900 p-4 md:p-8">
      <Link to="/" className="inline-block my-6 bg-white/20 text-black px-6 py-3 rounded-full hover:bg-white/30 hover:text-white transition-colors">
            <TiArrowBack/>
          </Link>
      <div className="max-w-5xl flex flex-col md:flex-row  mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        <img src={item.image} alt={item.itemname} className="w-full md:w-1/2   object-cover hover:scale-105" />
        <div className="p-6 w-full md:w-1/2">
          <h1 className="text-3xl font-bold">{item.itemname}</h1>
          <p className="text-slate-500">{item.category}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {item.itemprops.map((prop, index) => (
              <div key={index} className="bg-slate-50 border rounded-2xl p-4">
                <p className="text-sm text-slate-500">{prop.label}</p>
                <p className="text-lg font-semibold">{prop.value}</p>
              </div>
               ))}
          </div>
        </div>
      </div>
    </div>
  );
}