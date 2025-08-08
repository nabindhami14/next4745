import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlaneIcon, RocketIcon } from "lucide-react";
import { MobileNav } from "@/components/global/mobile-nav";

const tabs = [
  {
    name: "pnpm",
    icon: <PlaneIcon className="" />,
    value: "pnpm",
    content: "pnpm dlx shadcn@latest add tabs",
  },
  {
    name: "npm",
    icon: <RocketIcon className="" />,
    value: "npm",
    content: "npx shadcn@latest add tabs",
  },
];

const page = () => {
  return (
    <div className="container mx-auto">
      <MobileNav />

      <Tabs defaultValue={tabs[0].value} className="w-full">
        <TabsList className="w-full p-0 bg-background justify-start border-b rounded-none">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-none bg-background h-full data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary"
            >
              {tab.icon}
              <p className="hidden md:block">{tab.name}</p>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <ScrollArea className="min-h-[800px] w-full rounded-md border p-4"></ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default page;
