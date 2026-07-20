import React from "react";
import {
  X,
  Pin,
  Check,
  AlertCircle,
  Info,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { Notification } from "@/contexts/NotificationContext";
import { Button } from "@/components/ui/button";

interface NotificationToastProps {
  notification: Notification;
  onClose: () => void;
  onMarkAsRead: () => void;
  onTogglePin: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  notification,
  onClose,
  onMarkAsRead,
  onTogglePin,
}) => {
  const getIcon = () => {
    switch (notification.type) {
      case "success":
        return (
          <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        );
      case "warning":
        return (
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        );
      case "error":
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      case "info":
        return <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      default:
        return <Check className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex items-start gap-3 p-4 text-foreground">
      <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm text-foreground">
          {notification.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          {notification.message}
        </p>

        {notification.action && notification.actionLabel && (
          <Button
            variant="link"
            size="sm"
            className="mt-2 p-0 h-auto text-accent hover:text-accent/90"
            onClick={() => {
              // Handle action
              window.location.href = notification.action || "#";
            }}
          >
            {notification.actionLabel}
          </Button>
        )}
      </div>

      <div className="flex gap-1 flex-shrink-0">
        {!notification.isRead && (
          <button
            onClick={onMarkAsRead}
            className="p-1 hover:bg-muted rounded transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            aria-label="Mark notification as read"
          >
            <Check className="w-4 h-4 text-foreground" />
          </button>
        )}

        <button
          onClick={onTogglePin}
          className={`p-1 rounded transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
            notification.isPinned ? "bg-muted" : "hover:bg-muted"
          }`}
          aria-label={
            notification.isPinned ? "Unpin notification" : "Pin notification"
          }
        >
          <Pin
            className={`w-4 h-4 text-foreground ${notification.isPinned ? "fill-foreground" : ""}`}
          />
        </button>

        <button
          onClick={onClose}
          className="p-1 hover:bg-muted rounded transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4 text-foreground" />
        </button>
      </div>
    </div>
  );
};
