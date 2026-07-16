import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { products, loading, page, pages, total } = useSelector((state) => state.products);
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');

  const currentCategory = searchParams.get('category') || '';
  const currentPage = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    API.get('/products/categories').then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    dispatch(
      fetchProducts({
        keyword: searchParams.get('keyword') || '',
        category: searchParams.get('category') || '',
        page: currentPage,
      })
    );
  }, [dispatch, searchParams]);

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    if (!('page' in updates)) params.delete('page');
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParams({ keyword });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-brand-900">All Products</h1>
        <p className="text-brand-700 text-sm mt-1">{total} products available</p>
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-8">
        {/* Sidebar filters */}
        <aside className="space-y-6">
          <form onSubmit={handleSearch}>
            <label className="block text-sm font-semibold text-brand-900 mb-2">Search</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-3 py-2 rounded-lg border border-brand-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>
          </form>

          <div>
            <label className="block text-sm font-semibold text-brand-900 mb-2">Category</label>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => updateParams({ category: '' })}
                className={`text-left px-3 py-1.5 rounded-lg text-sm transition ${
                  !currentCategory ? 'bg-brand-500 text-white' : 'text-brand-700 hover:bg-brand-50'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => updateParams({ category: cat })}
                  className={`text-left px-3 py-1.5 rounded-lg text-sm capitalize transition ${
                    currentCategory === cat ? 'bg-brand-500 text-white' : 'text-brand-700 hover:bg-brand-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="aspect-square bg-brand-50 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-brand-100">
              <p className="text-brand-700 font-medium">No products match your search</p>
              <p className="text-brand-400 text-sm mt-1">Try a different keyword or category</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {[...Array(pages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => updateParams({ page: i + 1 })}
                      className={`w-9 h-9 rounded-full text-sm font-medium transition ${
                        currentPage === i + 1
                          ? 'bg-brand-500 text-white'
                          : 'text-brand-700 hover:bg-brand-50 border border-brand-100'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;