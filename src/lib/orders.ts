import { createClient } from '@supabase/supabase-js';
import { Lang, toLocalizedDigits } from '../data/catalog';
import { OrderRecord } from '../components/CartCheckoutPages';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

interface OrderRow {
  id: number;
  code: string;
  items: OrderRecord['items'];
  total: number;
  item_count: number;
  payment_method: OrderRecord['paymentMethod'];
  customer_name: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postal_code: string;
  created_at: string;
}

function rowToRecord(row: OrderRow, lang: Lang): OrderRecord {
  return {
    id: row.code,
    items: row.items,
    total: row.total,
    itemCount: row.item_count,
    paymentMethod: row.payment_method,
    customerName: row.customer_name,
    phone: row.phone,
    province: row.province,
    city: row.city,
    address: row.address,
    postalCode: row.postal_code,
    createdAt: toLocalizedDigits(
      new Date(row.created_at).toLocaleDateString(lang === 'en' ? 'en-US' : 'fa-IR'),
      lang,
    ),
  };
}

export async function saveOrder(
  order: Omit<OrderRecord, 'id' | 'createdAt'>,
  lang: Lang,
): Promise<OrderRecord> {
  const { data, error } = await supabase
    .from('carpet_orders')
    .insert({
      items: order.items,
      total: order.total,
      item_count: order.itemCount,
      payment_method: order.paymentMethod,
      customer_name: order.customerName,
      phone: order.phone,
      province: order.province,
      city: order.city,
      address: order.address,
      postal_code: order.postalCode,
    })
    .select()
    .single();
  if (error) throw error;
  return rowToRecord(data as OrderRow, lang);
}

export async function fetchOrders(lang: Lang): Promise<OrderRecord[]> {
  const { data, error } = await supabase
    .from('carpet_orders')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data as OrderRow[]).map((row) => rowToRecord(row, lang));
}
