'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const settingsSchema = z.object({
  paymentProvider: z.enum(['stripe', 'custom']),
  testMode: z.boolean().optional(),
  publicKey: z.string().optional(),
  secretKey: z.string().optional(),
  mediaProvider: z.enum(['local', 's3']),
  s3Bucket: z.string().optional(),
  s3Region: z.string().optional()
});

type SettingsForm = z.infer<typeof settingsSchema>;

export default function SettingsAdminPage() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      paymentProvider: 'stripe',
      mediaProvider: 'local'
    }
  });

  const onSubmit = (data: SettingsForm) => {
    console.log('settings submit', data);
  };

  return (
    <section className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
      <h2 className="text-xl font-semibold">Einstellungen</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-4 text-sm">
        <label className="grid gap-2">
          Zahlungsanbieter
          <select className="rounded-lg border border-brand-border px-3 py-2" {...register('paymentProvider')}>
            <option value="stripe">Stripe (Standard)</option>
            <option value="custom">Anderer Anbieter</option>
          </select>
          {errors.paymentProvider ? (
            <span className="text-xs text-red-600">{errors.paymentProvider.message}</span>
          ) : null}
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register('testMode')} />
          Testmodus aktiv
        </label>
        <label className="grid gap-2">
          Public Key (Placeholder)
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('publicKey')} />
        </label>
        <label className="grid gap-2">
          Secret Key (Placeholder)
          <input className="rounded-lg border border-brand-border px-3 py-2" {...register('secretKey')} />
        </label>
        <label className="grid gap-2">
          Media Provider
          <select className="rounded-lg border border-brand-border px-3 py-2" {...register('mediaProvider')}>
            <option value="local">Local/Dev Upload</option>
            <option value="s3">S3 kompatibel</option>
          </select>
        </label>
        <div className="grid gap-4 tablet:grid-cols-2">
          <label className="grid gap-2">
            S3 Bucket
            <input className="rounded-lg border border-brand-border px-3 py-2" {...register('s3Bucket')} />
          </label>
          <label className="grid gap-2">
            S3 Region
            <input className="rounded-lg border border-brand-border px-3 py-2" {...register('s3Region')} />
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
