import React, { useState, useEffect } from "react";
import { Search, ShoppingCart, Filter } from "lucide-react";
import petProductsData from "../../data/petProducts.json";

const PetProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    setProducts(petProductsData.petProducts);
    setFilteredProducts(petProductsData.petProducts);
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "price-low") {
        return a.price - b.price;
      } else if (sortBy === "price-high") {
        return b.price - a.price;
      }
      return 0;
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, sortBy]);

  const categories = [
    "Dog/Cat Food",
    "Toys",
    "Grooming Essentials",
    "Bedding and Apparel",
    "Health Supplements",
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">
            Pet Product Showcase
          </h1>
          <p className=" text-lg">
            Quality products for your furry friends
          </p>
        </div>

        <div className="mb-8 bg-surface rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 " />
              <input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 " />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-48 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
              >
                <option className="text-gray-500" value="all">All Categories</option>
                {categories.map((category) => (
                  <option className="text-gray-500" key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-40 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
            >
              <option className="text-gray-500" value="name">Sort by Name</option>
              <option className="text-gray-500" value="price-low">Price: Low to High</option>
              <option className="text-gray-500" value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mb-6 flex justify-between items-center">
          <p className="text-text-base">
            Showing {filteredProducts.length} of {products.length} products
          </p>
          {(searchTerm || selectedCategory !== "all") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="px-3 py-1 border border-gray-300 rounded-md text-text-foreground hover:bg-sage-500 "
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-surface rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all"
            >
              <div className="aspect-square bg-gray-100 rounded-t-lg flex items-center justify-center text-6xl">
                <div className="relative w-full h-full">
                  <img
                    src={`/images/products/${product.image}.jpg`}
                    alt={product.name}
                    className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
                  />
                </div>
              </div>

              <div className="p-4 space-y-3">
                <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">
                  {product.category}
                </span>

                <h3 className="font-semibold  line-clamp-2">
                  {product.name}
                </h3>

                <p className="text-sm  line-clamp-3">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-xl font-bold text-sage-500">
                    ${product.price.toFixed(2)}
                  </div>
                  <button
                    className="bg-sage-500 text-white px-3 py-1 rounded-md hover:scale-105 transition-transform"
                    onClick={() => {
                      alert(`Added "${product.name}" to cart! (Demo only)`);
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2 inline" />
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">
              <Search className="w-16 h-16 mx-auto " />
            </div>
            <h3 className="text-xl font-semibold  mb-2">
              No products found
            </h3>
            <p className="">
              Try adjusting your search terms or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetProducts;
