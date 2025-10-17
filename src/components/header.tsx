"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Edit } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { UserContext } from "@/context/user-context";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "./ui/label";

export function Header() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { email, setEmail } = useContext(UserContext);
  const [newEmail, setNewEmail] = useState(email);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
    
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const isDarkNow = (mutation.target as HTMLElement).classList.contains('dark');
                setIsDarkMode(isDarkNow);
            }
        });
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setNewEmail(email);
  }, [email]);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  const handleEmailChange = () => {
    setEmail(newEmail);
    setIsDialogOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="text-lg font-semibold md:text-xl font-headline text-primary">AgriPro</h1>
      </div>
      <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
        {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
           <Button variant="ghost" className="hidden sm:inline-flex gap-2 items-center">
            <span className="text-sm text-muted-foreground">{email}</span>
            <Edit className="h-3 w-3 text-muted-foreground" />
          </Button>
        </DialogTrigger>
         <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Change Email</DialogTitle>
              <DialogDescription>
                Update the email address used across the app.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="col-span-3"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={handleEmailChange}>Save</Button>
            </DialogFooter>
          </DialogContent>
      </Dialog>
    </header>
  );
}
