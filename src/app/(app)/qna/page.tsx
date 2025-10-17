
"use client";

import { useState, useContext } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { questions as initialQuestions, type Question } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle } from "lucide-react";
import { UserContext } from "@/context/user-context";

export default function QnAPage() {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [newQuestionTitle, setNewQuestionTitle] = useState("");
  const [newQuestionText, setNewQuestionText] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { email } = useContext(UserContext);

  const handleAskQuestion = () => {
    if (newQuestionTitle.trim() && newQuestionText.trim()) {
      const newQuestion: Question = {
        id: (questions.length + 1).toString(),
        user: { email: email },
        title: newQuestionTitle,
        text: newQuestionText,
        timestamp: new Date(),
      };
      setQuestions([newQuestion, ...questions]);
      setNewQuestionTitle("");
      setNewQuestionText("");
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline">Community Q&A</h1>
          <p className="text-muted-foreground">Ask questions and get answers from fellow farmers.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Ask Question
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Ask a new question</DialogTitle>
              <DialogDescription>
                Your question will be visible to the community.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input
                  id="title"
                  value={newQuestionTitle}
                  onChange={(e) => setNewQuestionTitle(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g., Best fertilizer for wheat?"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="question" className="text-right">
                  Question
                </Label>
                <Textarea
                  id="question"
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="col-span-3"
                  placeholder="Ask your question in detail."
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={handleAskQuestion}>Submit Question</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
