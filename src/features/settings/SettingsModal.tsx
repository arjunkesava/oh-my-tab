import { useState } from "react";
import { t } from "@/utilities/i18n";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SettingsIcon } from "@/components/icons";
import { GeneralSection } from "@/features/settings/GeneralSection";
import { ThumbnailsSection } from "@/features/settings/ThumbnailsSection";
import { BackgroundSection } from "@/features/settings/BackgroundSection";
import { FeaturesSection } from "@/features/settings/FeaturesSection";
import { SystemSection } from "@/features/settings/SystemSection";

export function SettingsModal() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("settings.open")}
          className="glass-panel rounded-full text-foreground-secondary transition-all duration-300 hover:rotate-45 hover:scale-105"
        >
          <SettingsIcon className="h-5 w-5" />
        </Button>
      </DialogTrigger>

      <DialogContent className="flex h-[600px] w-[700px] max-w-none flex-col overflow-hidden">
        <DialogHeader>
          <DialogTitle>{t("settings.title")}</DialogTitle>
        </DialogHeader>

        <Tabs
          defaultValue="general"
          orientation="vertical"
          className="flex min-h-0 w-full flex-1 gap-4"
        >
          <TabsList className="h-auto flex-col items-stretch justify-start">
            <TabsTrigger value="general">{t("settings.tab.general")}</TabsTrigger>
            <TabsTrigger value="thumbnails">
              {t("settings.tab.thumbnails")}
            </TabsTrigger>
            <TabsTrigger value="background">
              {t("settings.tab.background")}
            </TabsTrigger>
            <TabsTrigger value="features">
              {t("settings.tab.features")}
            </TabsTrigger>
            <TabsTrigger value="system">
              {t("settings.tab.system")}
            </TabsTrigger>
          </TabsList>

          <div className="min-h-0 flex-1 overflow-y-auto pr-1">
            <TabsContent value="general" className="mt-0">
              <GeneralSection />
            </TabsContent>
            <TabsContent value="thumbnails" className="mt-0">
              <ThumbnailsSection />
            </TabsContent>
            <TabsContent value="background" className="mt-0">
              <BackgroundSection />
            </TabsContent>
            <TabsContent value="features" className="mt-0">
              <FeaturesSection />
            </TabsContent>
            <TabsContent value="system" className="mt-0">
              <SystemSection />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
