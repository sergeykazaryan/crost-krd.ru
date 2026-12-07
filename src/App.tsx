import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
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
import { ConceptA } from "./pages/concepts/ConceptA.tsx";
import { ConceptB } from "./pages/concepts/ConceptB.tsx";
import { ConceptC } from "./pages/concepts/ConceptC.tsx";
import { V1Effect, V1Home, V1Object } from "./pages/variants/V1.tsx";
import { V2Home, V2Idea, V2Request, V2Room } from "./pages/variants/V2.tsx";
import { V3Home, V3Visit } from "./pages/variants/V3.tsx";
import { V4Box, V4Home, V4Order } from "./pages/variants/V4.tsx";
import { V5Article, V5Course, V5Home } from "./pages/variants/V5.tsx";
import {
  CwArticle,
  CwContacts,
  CwFinish,
  CwFinishes,
  CwFor,
  CwHome,
  CwJournal,
  CwLayout,
  CwProject,
  CwProjects,
  CwShowroom,
  CwTech,
} from "./pages/studios/cw.tsx";
import {
  MbArticle,
  MbContacts,
  MbFinish,
  MbFinishes,
  MbFor,
  MbHome,
  MbJournal,
  MbLayout,
  MbProject,
  MbProjects,
  MbShowroom,
  MbTech,
} from "./pages/studios/mb.tsx";
import {
  LimeChoosePage,
  LimeClientPage,
  LimeComparePage,
  LimeDesignerPage,
  LimeForemanPage,
  LimeMasterPage,
  LimeSpecifierPage,
} from "./pages/Lime.tsx";
import { CatalogPage } from "./pages/Catalog.tsx";
import { NotFoundPage } from "./pages/NotFound.tsx";
import { ProductPage } from "./pages/Product.tsx";
import {
  CertifiedMastersPage,
  ClientRoomPage,
  ClientsPage,
  BuildersPage,
  ContractorsPage,
  DesignersLandingPage,
  LibraryPage,
  LimeHubPage,
  LimeTopicPage,
  MastersPage,
  VenetianLandingPage,
} from "./pages/Hubs.tsx";
import { TexturesPage } from "./pages/Textures.tsx";
import { TrendsPage } from "./pages/Trends.tsx";

function LegacyRedirect({ from, to }: { from: string; to: string }) {
  const location = useLocation();
  const next = location.pathname.replace(from, to);
  return <Navigate to={`${next}${location.search}${location.hash}`} replace />;
}

function routerBasename(): string | undefined {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base === "" ? undefined : base;
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <CartProvider>
        <Routes>
          <Route path="cw" element={<CwLayout />}>
            <Route index element={<CwHome />} />
            <Route path="finishes" element={<CwFinishes />} />
            <Route path="finishes/veneziana" element={<CwFinish />} />
            <Route path="finishes/marmo" element={<CwFinish />} />
            <Route path="finishes/travertin" element={<CwFinish />} />
            <Route path="projects" element={<CwProjects />} />
            <Route path="projects/dom-na-holme" element={<CwProject />} />
            <Route path="projects/zala-na-suzdalskoy" element={<CwProject />} />
            <Route path="journal" element={<CwJournal />} />
            <Route path="journal/izvest" element={<CwArticle />} />
            <Route path="tech" element={<CwTech />} />
            <Route path="for/private" element={<CwFor />} />
            <Route path="for/designers" element={<CwFor />} />
            <Route path="for/masters" element={<CwFor />} />
            <Route path="for/developers" element={<CwFor />} />
            <Route path="showroom" element={<CwShowroom />} />
            <Route path="contacts" element={<CwContacts />} />
          </Route>
          <Route path="mb" element={<MbLayout />}>
            <Route index element={<MbHome />} />
            <Route path="finishes" element={<MbFinishes />} />
            <Route path="finishes/veneziana" element={<MbFinish />} />
            <Route path="finishes/marmo" element={<MbFinish />} />
            <Route path="finishes/travertin" element={<MbFinish />} />
            <Route path="projects" element={<MbProjects />} />
            <Route path="projects/dom-na-holme" element={<MbProject />} />
            <Route path="projects/zala-na-suzdalskoy" element={<MbProject />} />
            <Route path="journal" element={<MbJournal />} />
            <Route path="journal/izvest" element={<MbArticle />} />
            <Route path="tech" element={<MbTech />} />
            <Route path="for/private" element={<MbFor />} />
            <Route path="for/designers" element={<MbFor />} />
            <Route path="for/masters" element={<MbFor />} />
            <Route path="for/developers" element={<MbFor />} />
            <Route path="showroom" element={<MbShowroom />} />
            <Route path="contacts" element={<MbContacts />} />
          </Route>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="concept-a" element={<ConceptA />} />
            <Route path="concept-b" element={<ConceptB />} />
            <Route path="concept-c" element={<ConceptC />} />
            <Route path="v1" element={<V1Home />} />
            <Route path="v1/effect/veneziana" element={<V1Effect />} />
            <Route path="v1/effect/marmo" element={<V1Effect />} />
            <Route path="v1/effect/travertin" element={<V1Effect />} />
            <Route path="v1/effect/senator" element={<V1Effect />} />
            <Route path="v1/effect/relief" element={<V1Effect />} />
            <Route path="v1/object" element={<V1Object />} />
            <Route path="v2" element={<V2Home />} />
            <Route path="v2/room/living" element={<V2Room />} />
            <Route path="v2/room/bedroom" element={<V2Room />} />
            <Route path="v2/room/kitchen" element={<V2Room />} />
            <Route path="v2/idea/krd-012" element={<V2Idea />} />
            <Route path="v2/idea/krd-018" element={<V2Idea />} />
            <Route path="v2/idea/krd-021" element={<V2Idea />} />
            <Route path="v2/request" element={<V2Request />} />
            <Route path="v3" element={<V3Home />} />
            <Route path="v3/visit" element={<V3Visit />} />
            <Route path="v4" element={<V4Home />} />
            <Route path="v4/box" element={<V4Box />} />
            <Route path="v4/order" element={<V4Order />} />
            <Route path="v5" element={<V5Home />} />
            <Route path="v5/system/travertin" element={<V5Article />} />
            <Route path="v5/course" element={<V5Course />} />
            <Route path="lime" element={<Navigate to="/knowledge/lime" replace />} />
            <Route path="lime/*" element={<LegacyRedirect from="/lime" to="/knowledge/lime" />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="catalog" element={<CatalogPage />} />
            <Route path="textures" element={<TexturesPage />} />
            <Route path="catalog/:slug" element={<ProductPage />} />
            <Route path="effects" element={<EffectsPage />} />
            <Route path="effects/:slug" element={<EffectPage />} />
            <Route path="trends" element={<TrendsPage />} />
            <Route path="private-buyers" element={<ClientsPage />} />
            <Route path="private-buyers/:room" element={<ClientRoomPage />} />
            <Route path="clients" element={<Navigate to="/private-buyers" replace />} />
            <Route path="clients/*" element={<LegacyRedirect from="/clients" to="/private-buyers" />} />
            <Route path="masters" element={<MastersPage />} />
            <Route path="masters/certified" element={<CertifiedMastersPage />} />
            <Route path="contractors" element={<ContractorsPage />} />
            <Route path="builders" element={<BuildersPage />} />
            <Route path="designers" element={<DesignersLandingPage />} />
            <Route path="designers/cards" element={<DesignersPage />} />
            <Route path="library" element={<LibraryPage />} />
            <Route path="venetsianskaya-shtukaturka-krasnodar" element={<VenetianLandingPage />} />
            <Route path="samples" element={<SamplesPage />} />
            <Route path="system" element={<SystemPage />} />
            <Route path="colors" element={<ColorsPage />} />
            <Route path="calculator" element={<CalculatorPage />} />
            <Route path="knowledge" element={<KnowledgePage />} />
            <Route path="knowledge/video" element={<VideoPage />} />
            <Route path="knowledge/lime" element={<LimeHubPage />} />
            <Route path="knowledge/lime/what" element={<LimeTopicPage />} />
            <Route path="knowledge/lime/why" element={<LimeTopicPage />} />
            <Route path="knowledge/lime/vs-acrylic" element={<LimeTopicPage />} />
            <Route path="knowledge/lime/myths" element={<LimeTopicPage />} />
            <Route path="knowledge/lime/texture" element={<LimeTopicPage />} />
            <Route path="knowledge/lime/client" element={<LimeClientPage />} />
            <Route path="knowledge/lime/master" element={<LimeMasterPage />} />
            <Route path="knowledge/lime/foreman" element={<LimeForemanPage />} />
            <Route path="knowledge/lime/designer" element={<LimeDesignerPage />} />
            <Route path="knowledge/lime/specifier" element={<LimeSpecifierPage />} />
            <Route path="knowledge/lime/compare" element={<LimeComparePage />} />
            <Route path="knowledge/lime/choose" element={<LimeChoosePage />} />
            <Route path="knowledge/:slug" element={<ArticlePage />} />
            <Route path="school" element={<SchoolPage />} />
            <Route path="school/schedule" element={<SchedulePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectPage />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="partners" element={<DealersPage />} />
            <Route path="dealers" element={<Navigate to="/partners" replace />} />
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
