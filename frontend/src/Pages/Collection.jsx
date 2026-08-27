import React from "react";
import { useSearchParams } from "react-router-dom";
import { product } from "../data/Product";
import ProductCard from "../Component/ProductCard";

const Collection = () => {
 

  const [searchParams] = useSearchParams();

  const search = searchParams.get("search")?.toLowerCase() || "";
  const selectedCategory = searchParams.get("category") || "All";
   const offer = searchParams.get("offer") || "";

  console.log("Search value:", search);
console.log("Selected Category:", selectedCategory);

const filteredProducts = product.filter((item) => {
  console.log(
    "Selected:",
    selectedCategory,
    "| Product:",
    item.category,
    "| Match:",
    item.category === selectedCategory
  );

  const matchCategory =
    selectedCategory === "All" ||
    item.category === selectedCategory;

  const matchSearch =
    item.name.toLowerCase().includes(search) ||
    item.category.toLowerCase().includes(search);

  const matchOffer =
    offer === "50"
      ? item.discount === "50%"
      : true;

  return matchCategory && matchSearch && matchOffer;
});




  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">


      <div className="text-center mb-10">

        <h1 className="text-4xl font-bold text-[#0A263C]">
          Our Collection
        </h1>

        <p className="text-gray-500 mt-2">
          Discover the latest fashion trends
        </p>

      </div>



      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">


        {filteredProducts.length > 0 ? (

          filteredProducts.map((item)=>(

            <ProductCard
              key={item.id}
              product={item}
            />

          ))

        ) : (

          <p className="text-center col-span-full text-gray-500">
            No Products Found
          </p>

        )}


      </div>


    </div>
  );
};


export default Collection;