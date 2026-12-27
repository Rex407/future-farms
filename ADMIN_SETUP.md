# Future Farms admin setup

The CMS is available at `/admin`. It stores shared page content in Supabase and uploaded photos in a public Supabase Storage bucket. Only Supabase users with the server-managed `app_metadata.role = "admin"` claim can upload or publish changes. Do not assign the role through user-editable metadata.

## 1. Create the Supabase project

Create a Supabase project, then open **SQL Editor** and run [`supabase/setup.sql`](supabase/setup.sql). This creates the public site-content row, enables row-level security, creates the public image bucket, and limits image uploads to JPG, PNG, or WebP files up to 10 MB.

## 2. Configure the website

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using the project's API settings. Set the same two public variables in the website host's deployment environment, then restart the local app or redeploy the website.

The anon/publishable key is intended for browser use; row-level security controls what it can change. **Never place a Supabase service-role key in a `NEXT_PUBLIC_` variable or commit it to the repository.**

## 3. Create the administrator login

Create your account in Supabase **Authentication → Users**. Then run the included one-time role-grant script from PowerShell. Use the service-role key only in this local command; do not add it to `.env.local` or the deployed app:

```powershell
$env:NEXT_PUBLIC_SUPABASE_URL = "https://your-project.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY = "your-service-role-key"
node scripts/grant-admin.mjs admin@example.com
Remove-Item Env:SUPABASE_SERVICE_ROLE_KEY
```

Sign in at `http://localhost:3000/admin` with that user's email and password. The site admin can upload replacement images, edit page headings and introductions, update service summaries, and change email, phone, office, and WhatsApp details. Select **Save and publish** to make text and contact changes visible to visitors. An uploaded photo becomes public after the content is saved.

## Notes

- The public pages retain their bundled default content until Supabase is configured.
- Uploaded files are publicly readable because the marketing website displays them publicly. Only admins can upload, update, or delete objects through the configured storage policies.
- The consultation form still opens the visitor's email app; this CMS does not add server-side form delivery.
