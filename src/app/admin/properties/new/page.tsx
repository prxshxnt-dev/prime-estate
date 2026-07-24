import { PageHeader } from '@/components/admin/page-header';
import { PropertyForm } from '@/components/admin/property-form';
export default function NewPropertyPage() {
  return (<div><PageHeader title="New property" description="Add a residence to your portfolio." /><PropertyForm /></div>);
}
