import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertUserSchema, type User, type InsertUser } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Save, X } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: User;
}

export default function UserFormModal({ isOpen, onClose, user }: UserFormModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isEditing = !!user;

  const form = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      role: user?.role || "user",
      department: user?.department || "",
      status: user?.status || "active",
      bio: user?.bio || "",
      sendWelcomeEmail: user?.sendWelcomeEmail || 0,
      enableNotifications: user?.enableNotifications || 1,
      requirePasswordChange: user?.requirePasswordChange || 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      const response = await apiRequest("POST", "/api/users", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Success",
        description: "User created successfully",
      });
      onClose();
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create user",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      const response = await apiRequest("PUT", `/api/users/${user!.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      toast({
        title: "Success",
        description: "User updated successfully",
      });
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update user",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertUser) => {
    if (isEditing) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={onClose} data-testid="user-form-modal">
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {isEditing ? "Edit User" : "Add New User"}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-testid="button-close-modal"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-sm font-medium text-foreground">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                {...form.register("name")}
                placeholder="Enter full name"
                className="mt-2"
                data-testid="input-name"
              />
              {form.formState.errors.name && (
                <p className="mt-1 text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                {...form.register("email")}
                placeholder="Enter email address"
                className="mt-2"
                data-testid="input-email"
              />
              {form.formState.errors.email && (
                <p className="mt-1 text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                {...form.register("phone")}
                placeholder="Enter phone number"
                className="mt-2"
                data-testid="input-phone"
              />
            </div>

            <div>
              <Label htmlFor="role" className="text-sm font-medium text-foreground">
                Role
              </Label>
              <Select
                value={form.watch("role") || "user"}
                onValueChange={(value) => form.setValue("role", value as "admin" | "user" | "moderator")}
              >
                <SelectTrigger className="mt-2" data-testid="select-role">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrator</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="department" className="text-sm font-medium text-foreground">
                Department
              </Label>
              <Input
                id="department"
                {...form.register("department")}
                placeholder="Enter department"
                className="mt-2"
                data-testid="input-department"
              />
            </div>

            <div>
              <Label htmlFor="status" className="text-sm font-medium text-foreground">
                Status
              </Label>
              <Select
                value={form.watch("status") || "active"}
                onValueChange={(value) => form.setValue("status", value as "active" | "inactive" | "pending")}
              >
                <SelectTrigger className="mt-2" data-testid="select-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="bio" className="text-sm font-medium text-foreground">
              Bio
            </Label>
            <Textarea
              id="bio"
              {...form.register("bio")}
              placeholder="Enter bio (optional)"
              rows={4}
              className="mt-2"
              data-testid="textarea-bio"
            />
          </div>

          <Card className="bg-muted p-4">
            <h4 className="font-medium text-foreground mb-4">Additional Options</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sendWelcomeEmail"
                  checked={!!form.watch("sendWelcomeEmail")}
                  onCheckedChange={(checked) => form.setValue("sendWelcomeEmail", checked ? 1 : 0)}
                  data-testid="checkbox-welcome-email"
                />
                <Label htmlFor="sendWelcomeEmail" className="text-sm text-foreground">
                  Send welcome email
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="enableNotifications"
                  checked={!!form.watch("enableNotifications")}
                  onCheckedChange={(checked) => form.setValue("enableNotifications", checked ? 1 : 0)}
                  data-testid="checkbox-notifications"
                />
                <Label htmlFor="enableNotifications" className="text-sm text-foreground">
                  Enable notifications
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="requirePasswordChange"
                  checked={!!form.watch("requirePasswordChange")}
                  onCheckedChange={(checked) => form.setValue("requirePasswordChange", checked ? 1 : 0)}
                  data-testid="checkbox-password-change"
                />
                <Label htmlFor="requirePasswordChange" className="text-sm text-foreground">
                  Require password change on first login
                </Label>
              </div>
            </div>
          </Card>

          {Object.keys(form.formState.errors).length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Please fix the following errors:
                <ul className="mt-2 list-disc list-inside">
                  {Object.entries(form.formState.errors).map(([field, error]) => (
                    <li key={field}>{error?.message}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isPending}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="flex items-center space-x-2"
              data-testid="button-save"
            >
              {isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>{isEditing ? "Update User" : "Save User"}</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
