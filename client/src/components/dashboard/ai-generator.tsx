import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import type { DataSource } from "@/types";

export default function AiGenerator() {
  const [prompt, setPrompt] = useState("");
  const [selectedDataSource, setSelectedDataSource] = useState<string>("");
  const { toast } = useToast();

  const { data: dataSources } = useQuery<DataSource[]>({
    queryKey: ['/api/data-sources'],
  });

  const generateReportMutation = useMutation({
    mutationFn: ({ aiPrompt, dataSourceId }: { aiPrompt: string; dataSourceId?: string }) =>
      api.generateReport(aiPrompt, dataSourceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reports'] });
      queryClient.invalidateQueries({ queryKey: ['/api/users/stats'] });
      toast({
        title: "Report Generated!",
        description: "Your AI-powered report has been created successfully.",
      });
      setPrompt("");
      setSelectedDataSource("");
    },
    onError: (error: any) => {
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate report",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast({
        title: "Missing Prompt",
        description: "Please describe what kind of report you need.",
        variant: "destructive",
      });
      return;
    }

    generateReportMutation.mutate({
      aiPrompt: prompt,
      dataSourceId: selectedDataSource && selectedDataSource !== "none" ? selectedDataSource : undefined,
    });
  };

  const connectedSources = dataSources?.filter(ds => ds.isConnected) || [];

  return (
    <Card data-testid="ai-generator">
      <CardHeader>
        <CardTitle>AI Report Generator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="ai-prompt">Describe your report needs</Label>
          <Textarea
            id="ai-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Generate a sales performance report from Shopify data with revenue trends and top products..."
            rows={3}
            className="resize-none mt-2"
            data-testid="textarea-prompt"
          />
        </div>
        
        <div>
          <Label htmlFor="data-source">Select Data Source</Label>
          <Select value={selectedDataSource} onValueChange={setSelectedDataSource}>
            <SelectTrigger className="mt-2" data-testid="select-data-source">
              <SelectValue placeholder="Choose data source..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No specific source</SelectItem>
              {connectedSources.map((source) => (
                <SelectItem key={source.id} value={source.id}>
                  {source.name}
                </SelectItem>
              ))}
              <SelectItem value="upload">Upload CSV/Excel</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button
          onClick={handleGenerate}
          disabled={generateReportMutation.isPending || !prompt.trim()}
          className="w-full"
          data-testid="button-generate"
        >
          <i className="fas fa-magic mr-2" />
          {generateReportMutation.isPending ? "Generating..." : "Generate with AI"}
        </Button>
      </CardContent>
    </Card>
  );
}
