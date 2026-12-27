create table if not exists public.site_content (
  id text primary key check (id = 'main'),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
grant update on public.site_content to authenticated;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content for select
  using (true);

drop policy if exists "Admins can update site content" on public.site_content;
create policy "Admins can update site content"
  on public.site_content for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('future-farms', 'future-farms', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view website images" on storage.objects;
create policy "Public can view website images"
  on storage.objects for select
  using (bucket_id = 'future-farms');

drop policy if exists "Admins can upload website images" on storage.objects;
create policy "Admins can upload website images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'future-farms'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Admins can update website images" on storage.objects;
create policy "Admins can update website images"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'future-farms'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'future-farms'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Admins can delete website images" on storage.objects;
create policy "Admins can delete website images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'future-farms'
    and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

insert into public.site_content (id, content)
values (
  'main',
  $content$
  {
    "images": {
      "homeHero": "/hero-farm.jpg",
      "about": "/about-farm.jpg",
      "aboutPage": "/farmers.jpg",
      "advisory": "/hero-farm.jpg",
      "research": "/about-farm.jpg",
      "training": "/farmers.jpg",
      "projectDelivery": "/partners.jpg",
      "farmers": "/farmers.jpg",
      "ngoPartners": "/partners.jpg",
      "institutions": "/institutions.jpg",
      "agribusiness": "/agribusiness.jpg"
    },
    "galleries": {
      "advisory": [],
      "research": [],
      "training": [],
      "projectDelivery": []
    },
    "copy": {
      "homeHeroTitle": "Better decisions.\nStronger harvests.",
      "homeHeroDescription": "Practical expertise that connects farms, organisations and communities to resilient growth—from field planning to market opportunity.",
      "aboutHeading": "From understanding the field to strengthening the system.",
      "aboutDescription": "We help agricultural projects and enterprises move from plan to results. Our work covers everything from crop and livestock advice on the farm to surveys, evaluations and market linkages for large programmes.\nEvery engagement combines local understanding, technical rigour and practical delivery—so recommendations are useful, workable and ready for implementation.",
      "aboutPageTitle": "Better agriculture starts with understanding the people behind it.",
      "aboutPageDescription": "We work with farmers, cooperatives, businesses and development partners to turn agricultural knowledge into practical progress.",
      "advisoryTitle": "Practical guidance, rooted in the field.",
      "advisoryDescription": "Technical and business advice to help farmers, cooperatives and agricultural enterprises make informed decisions.",
      "researchTitle": "Useful evidence for better decisions.",
      "researchDescription": "Research, surveys and data services that help programmes understand needs, track progress and learn what works.",
      "trainingTitle": "Building skills that grow beyond the training.",
      "trainingDescription": "Practical learning for farmers, cooperatives and extension teams—designed to strengthen knowledge and confidence.",
      "projectDeliveryTitle": "From a strong plan to work on the ground.",
      "projectDeliveryDescription": "Agricultural programme design and implementation support, from early planning through field delivery and learning.",
      "contactTitle": "Request a consultation",
      "contactDescription": "Tell us what you are working on and what support you need. We’ll be in touch to discuss the next steps."
    },
    "serviceDescriptions": {
      "advisory": "Practical crop, livestock and climate-smart farming guidance.",
      "agribusiness": "Business planning and market support for agricultural enterprises.",
      "research": "Field research, surveys and actionable agricultural data.",
      "cooperatives": "Stronger cooperative governance, management and market readiness.",
      "training": "Practical learning for farmers, trainers and extension teams.",
      "projectDelivery": "Agricultural programme design, planning and implementation support.",
      "meal": "Monitoring, evaluation, accountability and learning for programmes.",
      "markets": "Market assessments, buyer linkages and value chain development.",
      "environment": "Agroforestry and sustainable land and water management."
    },
    "contact": {
      "email": "info@yourdomain.com",
      "phone": "+265 000 000 000",
      "office": "Malawi",
      "whatsapp": "265000000000"
    }
  }
  $content$::jsonb
)
on conflict (id) do nothing;
