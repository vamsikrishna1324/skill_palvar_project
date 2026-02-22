import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const SettingsPage = () => {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Configure facility preferences and system settings
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg text-card-foreground">Facility Information</h2>
        <div className="space-y-4">
          <div>
            <Label>Facility Name</Label>
            <Input defaultValue="Sunrise Care Home" className="mt-1.5" />
          </div>
          <div>
            <Label>Kitchen Manager</Label>
            <Input defaultValue="Sarah Johnson" className="mt-1.5" />
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg text-card-foreground">Notifications</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Low Stock Alerts</p>
            <p className="text-xs text-muted-foreground">Get notified when items are running low</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Expiry Warnings</p>
            <p className="text-xs text-muted-foreground">Alert 3 days before item expiry</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Allergy Conflict Alerts</p>
            <p className="text-xs text-muted-foreground">Warn when a meal contains resident allergens</p>
          </div>
          <Switch defaultChecked />
        </div>
      </div>

      <Button>Save Changes</Button>
    </div>
  );
};

export default SettingsPage;
