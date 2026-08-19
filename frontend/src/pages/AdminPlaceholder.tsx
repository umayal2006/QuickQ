import { Link } from "react-router-dom";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface AdminPlaceholderProps {
  title: string;
  description: string;
}

const AdminPlaceholder = ({ title, description }: AdminPlaceholderProps) => (
  <AdminLayout title={title}>
    <div className="admin-card text-center py-12">
      <p className="text-muted-foreground mb-6">{description}</p>
      <Button asChild variant="outline">
        <Link to="/admin" className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </Button>
    </div>
  </AdminLayout>
);

export default AdminPlaceholder;
