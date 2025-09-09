import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { api } from "@/lib/api";
import type { User } from "@/types";

export default function DataSources() {
  const [, setLocation] = useLocation();

  const { data: user, isLoading: userLoading } = useQuery<{ user: User }>({
    queryKey: ['/api/auth/me'],
    retry: false,
  });

  if (!userLoading && !user) {
    setLocation('/login');
    return null;
  }

  if (userLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar user={user?.user} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={user?.user} 
          title="Data Sources" 
          description="Manage your connected data sources and integrations"
        />
        
        <main className="flex-1 overflow-auto p-6">
          <Card>
            <CardContent className="flex items-center justify-center h-64">
              <div className="text-center">
                <i className="fas fa-database text-6xl text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Data Sources Page</h3>
                <p className="text-muted-foreground">This page will show all your data source integrations</p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
