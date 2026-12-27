import AdminDashboard from "../../components/AdminDashboard";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "Site Admin | Future Farms",
  description: "Manage Future Farms website images and content.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <SiteShell>
      <AdminDashboard />
    </SiteShell>
  );
}
