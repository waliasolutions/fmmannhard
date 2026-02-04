'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const productSchema = z.object({
  title: z.string().min(1, 'Pflichtfeld'),
  slug: z.string().min(1, 'Pflichtfeld'),
  description: z.string().min(1, 'Pflichtfeld'),
  price: z.string().min(1, 'Pflichtfeld'),
  compareAtPrice: z.string().optional(),
  stock: z.string().min(1, 'Pflichtfeld'),
  categories: z.string().optional()
});

type ProductForm = z.infer<typeof productSchema>;

export default function ProdukteAdminPage() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema)
  });

  const onSubmit = (data: ProductForm) => {
    console.log('product submit', data);
  };

  return (
    <section className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
      <h2 className="text-xl font-semibold">Produkte verwalten</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-4 text-sm">
        <label className="grid gap-2">
          Titel
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('title')} />
          {errors.title ? <span className="text-xs text-red-600">{errors.title.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Slug
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('slug')} />
          {errors.slug ? <span className="text-xs text-red-600">{errors.slug.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Beschreibung
          <textarea className="min-h-[120px] rounded-lg border border-brand-border px-3 py-2" {...register('description')} />
          {errors.description ? <span className="text-xs text-red-600">{errors.description.message}</span> : null}
        </label>
        <div className="grid gap-4 tablet:grid-cols-2">
          <label className="grid gap-2">
            Preis
            <input className="rounded-lg border border-brand-border px-3 py-2" {...register('price')} />
            {errors.price ? <span className="text-xs text-red-600">{errors.price.message}</span> : null}
          </label>
          <label className="grid gap-2">
            Vergleichspreis (optional)
            <input className="rounded-lg border border-brand-border px-3 py-2" {...register('compareAtPrice')} />
          </label>
        </div>
        <div className="grid gap-4 tablet:grid-cols-2">
          <label className="grid gap-2">
            Lagerbestand
            <input className="rounded-lg border border-brand-border px-3 py-2" {...register('stock')} />
            {errors.stock ? <span className="text-xs text-red-600">{errors.stock.message}</span> : null}
          </label>
          <label className="grid gap-2">
            Kategorien (CSV)
            <input className="rounded-lg border border-brand-border px-3 py-2" {...register('categories')} />
          </label>
        </div>
        <button
          type="submit"
          className="w-fit rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverted"
        >
          Speichern
        </button>
      </form>
    </section>
  );
}
