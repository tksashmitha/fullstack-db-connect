import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Users, ShoppingCart, Database, BarChart3 } from "lucide-react";

interface Stats {
  totalUsers: number;
  activeOrders: number;
  dbSize: string;
  apiRequests: number;
}

export default function StatsCards() {
  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const cards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      icon: Users,
      change: "+12.5%",
      changeText: "from last month",
      color: "blue",
    },
    {
      title: "Active Orders",
      value: stats?.activeOrders || 0,
      icon: ShoppingCart,
      change: "+8.2%",
      changeText: "from last week",
      color: "green",
    },
    {
      title: "Database Size",
      value: stats?.dbSize || "0 MB",
      icon: Database,
      change: "+2.1%",
      changeText: "storage growth",
      color: "purple",
    },
    {
      title: "API Requests",
      value: stats?.apiRequests || 0,
      icon: BarChart3,
      change: "+15.3%",
      changeText: "this hour",
      color: "orange",
    },
  ];

  const getIconBgColor = (color: string) => {
    switch (color) {
      case "blue": return "bg-blue-100";
      case "green": return "bg-green-100";
      case "purple": return "bg-purple-100";
      case "orange": return "bg-orange-100";
      default: return "bg-gray-100";
    }
  };

  const getIconColor = (color: string) => {
    switch (color) {
      case "blue": return "text-blue-600";
      case "green": return "text-green-600";
      case "purple": return "text-purple-600";
      case "orange": return "text-orange-600";
      default: return "text-gray-600";
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="p-6 border border-border">
            <div className="animate-pulse">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="mt-4 flex items-center">
                <div className="h-4 bg-gray-200 rounded w-12 mr-2"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="stats-cards">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} className="p-6 border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{card.title}</p>
                <p className="text-2xl font-semibold text-foreground" data-testid={`stat-${card.title.toLowerCase().replace(' ', '-')}`}>
                  {typeof card.value === 'number' ? card.value.toLocaleString() : card.value}
                </p>
              </div>
              <div className={`w-12 h-12 ${getIconBgColor(card.color)} rounded-lg flex items-center justify-center`}>
                <Icon className={`${getIconColor(card.color)} h-6 w-6`} />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className="text-green-600 text-sm font-medium">{card.change}</span>
              <span className="text-muted-foreground text-sm ml-2">{card.changeText}</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
