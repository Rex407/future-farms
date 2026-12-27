import { createClient } from "@supabase/supabase-js";

const email = process.argv[2]?.trim().toLowerCase();
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!email || !supabaseUrl || !serviceRoleKey) {
  throw new Error(
    "Usage: set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run node scripts/grant-admin.mjs admin@example.com",
  );
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

let page = 1;
let adminUser;

while (!adminUser) {
  const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
  if (error) throw new Error(`Unable to list Supabase users: ${error.message}`);

  adminUser = data.users.find((user) => user.email?.toLowerCase() === email);
  if (adminUser || data.users.length < 1000) break;
  page += 1;
}

if (!adminUser) {
  throw new Error(`No Supabase Auth user found for ${email}. Create the user in Supabase first.`);
}

const { error } = await supabase.auth.admin.updateUserById(adminUser.id, {
  app_metadata: { ...adminUser.app_metadata, role: "admin" },
});

if (error) throw new Error(`Unable to grant administrator role: ${error.message}`);

console.log(`Granted the site administrator role to ${email}.`);
