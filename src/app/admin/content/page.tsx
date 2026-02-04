'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const contentSchema = z.object({
  page: z.string().min(1, 'Pflichtfeld'),
  section: z.string().min(1, 'Pflichtfeld'),
  title: z.string().min(1, 'Pflichtfeld'),
  body: z.string().min(1, 'Pflichtfeld')
});

type ContentForm = z.infer<typeof contentSchema>;

export default function ContentAdminPage() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ContentForm>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      page: 'Start',
      section: 'Hero'
    }
  });

  const onSubmit = (data: ContentForm) => {
    console.log('content submit', data);
  };

  return (
    <section className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
      <h2 className="text-xl font-semibold">Inhalte bearbeiten</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-4 text-sm">
        <label className="grid gap-2">
          Seite
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('page')} />
          {errors.page ? <span className="text-xs text-red-600">{errors.page.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Abschnitt
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('section')} />
          {errors.section ? <span className="text-xs text-red-600">{errors.section.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Titel
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('title')} />
          {errors.title ? <span className="text-xs text-red-600">{errors.title.message}</span> : null}
        </label>
        <label className="grid gap-2">
          Inhalt
          <textarea className="min-h-[140px] rounded-lg border border-brand-border px-3 py-2" {...register('body')} />
          {errors.body ? <span className="text-xs text-red-600">{errors.body.message}</span> : null}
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
