import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { questions } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import { MessageCircle, ThumbsUp, PlusCircle } from "lucide-react";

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
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={q.user.avatar} alt={q.user.name} />
                  <AvatarFallback>{q.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="font-headline">{q.title}</CardTitle>
                  <CardDescription>
                    Asked by {q.user.name} • {formatDistanceToNow(q.timestamp, { addSuffix: true })}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{q.text}</p>
            </CardContent>
            <CardFooter className="flex gap-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{q.likes} Likes</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MessageCircle className="h-4 w-4" />
                    <span>{q.answers} Answers</span>
                </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
