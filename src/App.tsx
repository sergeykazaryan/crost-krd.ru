import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./cart.tsx";
import { Layout } from "./layout.tsx";
import {
  AboutPage,
  ArticlePage,
  CertificatesPage,
  ContactsPage,
  DealersPage,
  DecoratorsPage,
  KnowledgePage,
  MapPage,
  NewsPage,
  PrivacyPage,
  ProjectPage,
  ProjectsPage,
  SchedulePage,
  SchoolPage,
  VideoPage,
  WherePage,
} from "./pages/Content.tsx";
import {
  CalculatorPage,
  CartPage,
  CheckoutPage,
  ColorsPage,
  OrderPage,
  ReceiptPage,
  SamplesPage,
  SystemPage,
} from "./pages/Commerce.tsx";
import { DesignersPage } from "./pages/Designers.tsx";
import { EffectPage, EffectsPage } from "./pages/Effects.tsx";
import { HomePage } from "./pages/Home.tsx";
import {
  LimeChoosePage,
  LimeClientPage,
  LimeComparePage,
  LimeDesignerPage,
  LimeForemanPage,
  LimeMasterPage,
  LimePage,
  LimeSpecifierPage,
} from "./pages/Lime.tsx";
import { CatalogPage } from "./pages/Catalog.tsx";
import { NotFoundPage } from "./pages/NotFound.tsx";
import { ProductPage } from "./pages/Product.tsx";
import { TexturesPage } from "./pages/Textures.tsx";
import { TrendsPage } from "./pages/Trends.tsx";

function routerBasename(): string | undefined {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base === "" ? undefined : base;
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="lime" element={<LimePage />} />
            <Route path="lime/client" element={<LimeClientPage />} />
            <Route path="lime/master" element={<LimeMasterPage />} />
            <Route path="lime/foreman" element={<LimeForemanPage />} />
            <Route path="lime/designer" element={<LimeDesignerPage />} />
            <Route path="lime/specifier" element={<LimeSpecifierPage />} />
            <Route path="lime/compare" element={<LimeComparePage />} />
            <Route path="lime/choose" element={<LimeChoosePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="catalog" element={<CatalogPage />} />
            <Route path="textures" element={<TexturesPage />} />
            <Route path="catalog/:slug" element={<ProductPage />} />
            <Route path="effects" element={<EffectsPage />} />
            <Route path="effects/:slug" element={<EffectPage />} />
            <Route path="trends" element={<TrendsPage />} />
            <Route path="designers" element={<DesignersPage />} />
            <Route path="samples" element={<SamplesPage />} />
            <Route path="system" element={<SystemPage />} />
            <Route path="colors" element={<ColorsPage />} />
            <Route path="calculator" element={<CalculatorPage />} />
            <Route path="knowledge" element={<KnowledgePage />} />
            <Route path="knowledge/video" element={<VideoPage />} />
            <Route path="knowledge/:slug" element={<ArticlePage />} />
            <Route path="school" element={<SchoolPage />} />
            <Route path="school/schedule" element={<SchedulePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectPage />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="dealers" element={<DealersPage />} />
            <Route path="decorators" element={<DecoratorsPage />} />
            <Route path="where" element={<WherePage />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="order" element={<OrderPage />} />
            <Route path="receipt/:id" element={<ReceiptPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="map" element={<MapPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
