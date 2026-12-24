import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";

type NavbarIslandProps = {
  hidden?: boolean;
};

export default function NavbarIsland({ hidden = false }: NavbarIslandProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider delayDuration={0}>
        <Navbar hidden={hidden} />
      </TooltipProvider>
    </ThemeProvider>
  );
}
