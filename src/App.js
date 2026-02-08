import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './Components/common/ErrorBoundary';

// Pages
import Home from './Pages/Home';
import LoginPage from './Auth/LoginPage';
import SigninPage from './Auth/SigninPage';
import SpecificItem from './Pages/SpecificItem';
import SpecificCategory from './Pages/SpecificCategory';
import Cart from './Pages/Cart';

// Admin Pages
import AdminLayout from './Admin/Layout/AdminLayout';
import DashboardOverview from './Admin/Pages/DashboardOverview';
import CategoryPage from './Admin/Pages/CategoryPage';
import ProductPage from './Admin/Pages/ProductPage';
import VariantPage from './Admin/Pages/VariantPage';
import BannerPage from './Admin/Pages/BannerPage';
import UserPage from './Admin/Pages/UserPage';
import OrderPage from './Admin/Pages/OrderPage';
import BrandPage from './Admin/Pages/BrandPage';

// Dealer Layout
import DealerLayout from './Dealer/Layout/DealerLayout';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes default
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <Router>
          <div className="App">
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#333',
                  color: '#fff',
                  borderRadius: '12px',
                },
                success: {
                  iconTheme: {
                    primary: '#0ea5e9',
                    secondary: '#fff',
                  },
                },
              }}
            />
            <Routes>
              {/* Frontend Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/si/:id" element={<SpecificItem />} />
              <Route path="/sc" element={<SpecificCategory />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signin" element={<SigninPage />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<DashboardOverview />} />
                <Route path="categories" element={<CategoryPage />} />
                <Route path="products" element={<ProductPage />} />
                <Route path="variants" element={<VariantPage />} />
                <Route path="banners" element={<BannerPage />} />
                <Route path="users" element={<UserPage />} />
                <Route path="orders" element={<OrderPage />} />
                <Route path="brands" element={<BrandPage />} />
              </Route>

              {/* Dealer Routes */}
              <Route path="/dealer" element={<DealerLayout />}>
                <Route path="dashboard" element={<DashboardOverview />} />
                <Route path="brands" element={<BrandPage />} />
                <Route path="products" element={<ProductPage />} />
                <Route path="variants" element={<VariantPage />} />
                <Route path="orders" element={<OrderPage />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </ErrorBoundary>
      {/* React Query Devtools - only in development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
