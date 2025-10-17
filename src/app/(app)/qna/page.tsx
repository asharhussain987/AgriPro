import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { questions } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function QnAPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline">Community Q&A</h1>
          <p className="text-muted-foreground">Ask questions and get answers from fellow farmers.</p>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Ask Question
        </Button>
      </div>
      <div className="space-y-4">
        {questions.map((q) => (
          <Card key={q.id}>
            <CardHeader>
                <div className="flex-1">
                  <CardTitle className="font-headline">{q.title}</CardTitle>
                  <CardDescription>
                    Asked by {q.user.email} • {formatDistanceToNow(q.timestamp, { addSuffix: true })}
                  </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{q.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
