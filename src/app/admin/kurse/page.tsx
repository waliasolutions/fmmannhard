'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const courseSchema = z.object({
  title: z.string().min(1, 'Pflichtfeld'),
  shortDescription: z.string().min(1, 'Pflichtfeld'),
  longDescription: z.string().min(1, 'Pflichtfeld'),
  date: z.string().min(1, 'Pflichtfeld'),
  location: z.string().min(1, 'Pflichtfeld'),
  price: z.string().min(1, 'Pflichtfeld'),
  featured: z.boolean().optional(),
  ctaLink: z.string().min(1, 'Pflichtfeld')
});

type CourseForm = z.infer<typeof courseSchema>;

export default function CoursesAdminPage() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<CourseForm>({
    resolver: zodResolver(courseSchema)
  });

  const onSubmit = (data: CourseForm) => {
    console.log('course submit', data);
  };

  return (
    <section className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
      <h2 className="text-xl font-semibold">Kurse verwalten</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-4 text-sm">
        <label className="grid gap-2">
          Titel
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('title')} />
          {errors.title ? <span className="text-xs text-red-600">{errors.title.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Kurzbeschreibung
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('shortDescription')} />
          {errors.shortDescription ? (
            <span className="text-xs text-red-600">{errors.shortDescription.message}</span>
          ) : null}
        </label>
        <label className="grid gap-2">
          Langbeschreibung
          <textarea className="min-h-[120px] rounded-lg border border-brand-border px-3 py-2" {...register('longDescription')} />
          {errors.longDescription ? (
            <span className="text-xs text-red-600">{errors.longDescription.message}</span>
          ) : null}
        </label>
        <label className="grid gap-2">
          Datum(e)
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('date')} />
          {errors.date ? <span className="text-xs text-red-600">{errors.date.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Ort / Online
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('location')} />
          {errors.location ? <span className="text-xs text-red-600">{errors.location.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Preis
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('price')} />
          {errors.price ? <span className="text-xs text-red-600">{errors.price.message}</span> : null}
        </label>
        <label className="grid gap-2">
          CTA-Link
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('ctaLink')} />
          {errors.ctaLink ? <span className="text-xs text-red-600">{errors.ctaLink.message}</span> : null}
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register('featured')} />
          Featured
        </label>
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
