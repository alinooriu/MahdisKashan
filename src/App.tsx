/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  CARPET_PRODUCTS,
  CarpetProduct,
  CarpetSize,
  Lang,
  PageView,
  PaymentMethod,
  SIZE_META,
} from './data/catalog';
import { Footer, Header } from './components/LayoutChrome';
import { HomePage } from './components/HomePage';
import { ProductDetailPage } from './components/ProductDetailPage';
import {
  CartItem,
  CartPage,
  CheckoutPage,
  ConfirmationPage,
  OrderRecord,
} from './components/CartCheckoutPages';
import {
  AccountDrawer,
  InstallmentModal,
  SearchOverlay,
  ShowroomModal,
} from './components/Modals';
import { CarpetLoader } from './components/CarpetLoader';
import { saveOrder, fetchOrders } from './lib/orders';

const STORAGE_KEYS = {
  lang: 'mahdis_lang_v2',
  cart: 'mahdis_cart_v2',
  orders: 'mahdis_orders_v2',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseHash(): { view: PageView; productId?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash === 'cart') return { view: 'cart' };
  if (hash === 'checkout') return { view: 'checkout' };
  if (hash === 'confirmation') return { view: 'confirmation' };
  if (hash.startsWith('product/')) {
    const id = hash.slice('product/'.length);
    if (CARPET_PRODUCTS.some((p) => p.id === id)) {
      return { view: 'product', productId: id };
    }
  }
  return { view: 'home' };
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadJson<Lang>(STORAGE_KEYS.lang, 'fa'));
  const [view, setView] = useState<PageView>(() => parseHash().view);
  const [activeProductId, setActiveProductId] = useState<string>(
    () => parseHash().productId ?? CARPET_PRODUCTS[0].id,
  );
  const [activeInitialSize, setActiveInitialSize] = useState<CarpetSize>('12m');

  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadJson<OrderRecord[]>(STORAGE_KEYS.orders, []),
  );
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() => {
    const saved = loadJson<OrderRecord[]>(STORAGE_KEYS.orders, []);
    return saved[0] ?? null;
  });

  useEffect(() => {
    let cancelled = false;
    fetchOrders(lang)
      .then((remote) => {
        if (cancelled) return;
        setOrders((prev) => {
          const seen = new Set(remote.map((o) => o.id));
          const localOnly = prev.filter((o) => !seen.has(o.id));
          return [...remote, ...localOnly];
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [installmentOpen, setInstallmentOpen] = useState(false);
  const [installmentProduct, setInstallmentProduct] = useState<CarpetProduct | null>(null);
  const [installmentSize, setInstallmentSize] = useState<CarpetSize>('12m');
  const [showroomOpen, setShowroomOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const activeProduct = useMemo(
    () => CARPET_PRODUCTS.find((p) => p.id === activeProductId) ?? CARPET_PRODUCTS[0],
    [activeProductId],
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setView(parsed.view);
      if (parsed.productId) setActiveProductId(parsed.productId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const navigateTo = (nextView: PageView, productId?: string) => {
    const targetHash =
      nextView === 'home'
        ? '#/'
        : nextView === 'product'
          ? `#/product/${productId ?? activeProductId}`
          : `#/${nextView}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setView(nextView);
    if (productId) setActiveProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoSection = (sectionId: string) => {
    if (view !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProduct = (product: CarpetProduct, initialSize: CarpetSize = '12m') => {
    setActiveProductId(product.id);
    setActiveInitialSize(initialSize);
    navigateTo('product', product.id);
  };

  const handleAddToCart = (product: CarpetProduct, size: CarpetSize, swatchId: string) => {
    const key = `${product.id}__${size}__${swatchId}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, productId: product.id, size, swatchId, quantity: 1 }];
    });
    navigateTo('cart');
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleOpenInstallments = (product?: CarpetProduct, size?: CarpetSize) => {
    setInstallmentProduct(product ?? activeProduct);
    setInstallmentSize(size ?? '12m');
    setInstallmentOpen(true);
  };

  const handleSubmitOrder = async (details: {
    customerName: string;
    phone: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
    paymentMethod: PaymentMethod;
  }) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const orderItems = cart
      .map((item) => {
        const p = CARPET_PRODUCTS.find((x) => x.id === item.productId);
        if (!p) return null;
        const sw = p.swatches.find((s) => s.id === item.swatchId) ?? p.swatches[0];
        const unit =
          Math.round((p.basePrice12m * SIZE_META[item.size].multiplier) / 100000) * 100000;
        return {
          name: p.name[lang],
          sizeLabel: SIZE_META[item.size].label[lang],
          swatchLabel: sw.label[lang],
          quantity: item.quantity,
          image: p.image,
          lineTotal: unit * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const total = orderItems.reduce((sum, i) => sum + i.lineTotal, 0);
    const itemCount = orderItems.reduce((sum, i) => sum + i.quantity, 0);

    try {
      const saved = await saveOrder(
        {
          items: orderItems,
          total,
          itemCount,
          paymentMethod: details.paymentMethod,
          customerName: details.customerName,
          phone: details.phone,
          province: details.province,
          city: details.city,
          address: details.address,
          postalCode: details.postalCode,
        },
        lang,
      );
      setOrders((prev) => [saved, ...prev]);
      setLastOrder(saved);
      setCart([]);
      navigateTo('confirmation');
    } catch {
      setSaveError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#241416] flex flex-col">
      <Header
        lang={lang}
        onChangeLang={setLang}
        cartCount={cartCount}
        wishlistCount={orders.length}
        onGoHome={() => navigateTo('home')}
        onGoSection={handleGoSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => navigateTo('cart')}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenShowroom={() => setShowroomOpen(true)}
        onOpenInstallments={() => handleOpenInstallments()}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomePage
            lang={lang}
            products={CARPET_PRODUCTS}
            onSelectProduct={handleSelectProduct}
            onOpenInstallments={() => handleOpenInstallments()}
            onOpenShowroom={() => setShowroomOpen(true)}
          />
        )}

        {view === 'product' && (
          <ProductDetailPage
            lang={lang}
            product={activeProduct}
            initialSize={activeInitialSize}
            allProducts={CARPET_PRODUCTS}
            onGoHome={() => navigateTo('home')}
            onSelectProduct={(p) => handleSelectProduct(p, '12m')}
            onAddToCart={handleAddToCart}
            onOpenInstallments={(p, sz) => handleOpenInstallments(p, sz)}
          />
        )}

        {view === 'cart' && (
          <CartPage
            lang={lang}
            items={cart}
            products={CARPET_PRODUCTS}
            onGoHome={() => navigateTo('home')}
            onProceedCheckout={() => navigateTo('checkout')}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onSelectProduct={(p) => handleSelectProduct(p, '12m')}
          />
        )}

        {view === 'checkout' && (
          <>
            {cart.length === 0 ? (
              <CartPage
                lang={lang}
                items={cart}
                products={CARPET_PRODUCTS}
                onGoHome={() => navigateTo('home')}
                onProceedCheckout={() => navigateTo('checkout')}
                onUpdateQty={handleUpdateQty}
                onRemove={handleRemoveItem}
                onSelectProduct={(p) => handleSelectProduct(p, '12m')}
              />
            ) : (
              <CheckoutPage
                lang={lang}
                items={cart}
                products={CARPET_PRODUCTS}
                onGoHome={() => navigateTo('home')}
                onGoCart={() => navigateTo('cart')}
                onSubmitOrder={handleSubmitOrder}
              />
            )}
          </>
        )}

        {view === 'confirmation' && lastOrder && (
          <ConfirmationPage
            lang={lang}
            order={lastOrder}
            onGoHome={() => navigateTo('home')}
            onOpenShowroom={() => setShowroomOpen(true)}
          />
        )}

        {view === 'confirmation' && !lastOrder && (
          <CartPage
            lang={lang}
            items={cart}
            products={CARPET_PRODUCTS}
            onGoHome={() => navigateTo('home')}
            onProceedCheckout={() => navigateTo('checkout')}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onSelectProduct={(p) => handleSelectProduct(p, '12m')}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onGoSection={handleGoSection}
        onOpenInstallments={() => handleOpenInstallments()}
        onOpenShowroom={() => setShowroomOpen(true)}
        onChangeLang={setLang}
      />

      <InstallmentModal
        lang={lang}
        open={installmentOpen}
        products={CARPET_PRODUCTS}
        initialProduct={installmentProduct}
        initialSize={installmentSize}
        onClose={() => setInstallmentOpen(false)}
        onSelectForCheckout={(p, sz) => handleSelectProduct(p, sz)}
      />

      <ShowroomModal lang={lang} open={showroomOpen} onClose={() => setShowroomOpen(false)} />

      <SearchOverlay
        lang={lang}
        open={searchOpen}
        products={CARPET_PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelect={(p) => handleSelectProduct(p, '12m')}
      />

      <AccountDrawer
        lang={lang}
        open={accountOpen}
        orders={orders}
        onClose={() => setAccountOpen(false)}
        onClearOrders={() => setOrders([])}
      />

      <CarpetLoader visible={isSubmitting} lang={lang} />

      {saveError && (
        <div className="fixed bottom-4 inset-x-4 z-[90] mx-auto max-w-md border border-[#6E141E]/40 bg-[#FDF3F3] px-4 py-3 text-center text-[13px] font-semibold text-[#6E141E] shadow-lg">
          {lang === 'en'
            ? 'Could not save your order. Please check your connection and try again.'
            : 'ذخیره سفارش ممکن نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید.'}
        </div>
      )}
    </div>
  );
}
